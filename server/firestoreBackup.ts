import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { FieldValue, GeoPoint, Timestamp } from 'firebase-admin/firestore';

/**
 * A free backup: every document as one line of JSON, plus a manifest with a count and a checksum.
 * The file holds private data in clear text, so it must stay on the owner's own computer.
 */
export interface BackupManifest {
  documents: number;
  sha256: string;
  collections: Record<string, number>;
}

const TYPE = '$type';

export function encodeValue(value: any): any {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return value;
  if (typeof value === 'number') {
    return Number.isFinite(value) && !Object.is(value, -0) ? value : { [TYPE]: 'number', value: Object.is(value, -0) ? '-0' : String(value) };
  }
  if (Array.isArray(value)) return value.map(encodeValue);
  if (value instanceof Timestamp) return { [TYPE]: 'timestamp', s: value.seconds, n: value.nanoseconds };
  if (value instanceof GeoPoint) return { [TYPE]: 'geo', lat: value.latitude, lng: value.longitude };
  if (value instanceof Uint8Array) return { [TYPE]: 'bytes', value: Buffer.from(value).toString('base64') };
  if (typeof value?.toArray === 'function') return { [TYPE]: 'vector', value: value.toArray() };
  if (typeof value?.path === 'string' && typeof value?.firestore === 'object') return { [TYPE]: 'ref', path: value.path };
  if (Object.getPrototypeOf(value) !== Object.prototype && Object.getPrototypeOf(value) !== null) {
    throw new Error(`Unsupported value of type ${value?.constructor?.name}.`);
  }
  const map = Object.fromEntries(Object.keys(value).sort().map(key => [key, encodeValue(value[key])]));
  return TYPE in value ? { [TYPE]: 'map', value: map } : map;
}

export function decodeValue(value: any, db: any): any {
  if (value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map(item => decodeValue(item, db));
  const decodeMap = (map: any) => Object.fromEntries(Object.entries(map).map(([key, item]) => [key, decodeValue(item, db)]));
  switch (value[TYPE]) {
    case undefined: return decodeMap(value);
    case 'number': return Number(value.value);
    case 'timestamp': return new Timestamp(value.s, value.n);
    case 'geo': return new GeoPoint(value.lat, value.lng);
    case 'bytes': return Buffer.from(value.value, 'base64');
    case 'vector': return FieldValue.vector(value.value);
    case 'ref': return db.doc(value.path);
    case 'map': return decodeMap(value.value);
    default: throw new Error(`Unknown stored type ${value[TYPE]}.`);
  }
}

/** Visits every document, including those in subcollections of a document that no longer exists. */
async function forEachDocument(db: any, maxReads: number, visit: (path: string, data: any) => void): Promise<void> {
  let reads = 0;
  const spend = (count: number) => {
    reads += count;
    if (reads > maxReads) throw new Error(`Stopped after about ${maxReads} reads, to stay inside the free daily quota.`);
  };
  // One request per document is slow in turn, so up to 40 run together.
  let free = 40;
  const waiting: Array<() => void> = [];
  const listCollections = async (parent: any): Promise<any[]> => {
    if (free > 0) free -= 1;
    else await new Promise<void>(resolve => waiting.push(resolve));
    try {
      return await parent.listCollections();
    } finally {
      const next = waiting.shift();
      if (next) next();
      else free += 1;
    }
  };
  const walk = async (parent: any): Promise<void> => {
    spend(1);
    const collections = await listCollections(parent);
    for (const collection of collections.sort((a: any, b: any) => (a.id < b.id ? -1 : 1))) {
      const refs = await collection.listDocuments();
      spend(refs.length * 2);
      for (let i = 0; i < refs.length; i += 100) {
        const snaps = await db.getAll(...refs.slice(i, i + 100));
        for (const snap of snaps) if (snap.exists) visit(snap.ref.path, snap.data());
        await Promise.all(snaps.map((snap: any) => walk(snap.ref)));
      }
    }
  };
  await walk(db);
}

const toLine = (docPath: string, data: any) => `${JSON.stringify({ path: docPath, data: encodeValue(data) })}\n`;

function newManifest() {
  const hash = crypto.createHash('sha256');
  const manifest: BackupManifest = { documents: 0, sha256: '', collections: {} };
  return {
    add(docPath: string, line: string) {
      hash.update(line);
      manifest.documents += 1;
      const collection = docPath.split('/').filter((_, i) => i % 2 === 0).join('/*/');
      manifest.collections[collection] = (manifest.collections[collection] || 0) + 1;
    },
    finish: () => ({ ...manifest, sha256: hash.digest('hex') }),
  };
}

/** Writes backup.jsonl and manifest.json into a new directory. It never changes the database. */
export async function backupFirestore(params: { db: any; directory: string; maxReads?: number }): Promise<BackupManifest> {
  const { db, directory, maxReads = 40_000 } = params;
  fs.mkdirSync(directory, { mode: 0o700 }); // Fails if it exists, so an older backup is never overwritten.
  const partial = path.join(directory, 'backup.partial');
  const file = fs.openSync(partial, 'wx', 0o600);
  const summary = newManifest();
  try {
    await forEachDocument(db, maxReads, (docPath, data) => {
      const line = toLine(docPath, data);
      fs.writeSync(file, line);
      summary.add(docPath, line);
    });
    fs.fsyncSync(file);
  } finally {
    fs.closeSync(file);
  }
  const manifest = summary.finish();
  fs.renameSync(partial, path.join(directory, 'backup.jsonl'));
  fs.writeFileSync(path.join(directory, 'manifest.json'), JSON.stringify(manifest, null, 2), { mode: 0o600, flag: 'wx' });
  return manifest;
}

/** Reads a backup and refuses it unless it matches its manifest exactly. */
export async function readBackup(directory: string): Promise<Array<{ path: string; data: any }>> {
  const expected: BackupManifest = JSON.parse(fs.readFileSync(path.join(directory, 'manifest.json'), 'utf8'));
  const summary = newManifest();
  const documents: Array<{ path: string; data: any }> = [];
  const lines = readline.createInterface({ input: fs.createReadStream(path.join(directory, 'backup.jsonl')), crlfDelay: Infinity });
  for await (const line of lines) {
    const doc = JSON.parse(line);
    summary.add(doc.path, `${line}\n`);
    documents.push(doc);
  }
  const actual = summary.finish();
  if (actual.sha256 !== expected.sha256 || actual.documents !== expected.documents) {
    throw new Error('The backup file does not match its manifest. Do not use it.');
  }
  return documents;
}

/** Compares a backup with the database and returns the paths that differ. It writes nothing. */
export async function compareBackup(params: { db: any; directory: string; maxReads?: number }) {
  const stored = new Map((await readBackup(params.directory)).map(doc => [doc.path, JSON.stringify(doc.data)]));
  const changed: string[] = [];
  const added: string[] = [];
  await forEachDocument(params.db, params.maxReads ?? 40_000, (docPath, data) => {
    const before = stored.get(docPath);
    if (before === undefined) added.push(docPath);
    else if (before !== JSON.stringify(encodeValue(data))) changed.push(docPath);
    stored.delete(docPath);
  });
  return { changed, added, missing: [...stored.keys()] };
}

/**
 * Puts the listed documents back exactly as they were. It never deletes a document that is newer than
 * the backup. Restoring everything by accident is not possible, because the paths must be named.
 */
export async function restoreDocuments(params: { db: any; directory: string; paths: string[]; apply?: boolean }) {
  const wanted = new Set(params.paths);
  const documents = (await readBackup(params.directory)).filter(doc => wanted.has(doc.path));
  if (documents.length !== wanted.size) throw new Error('At least one of the paths is not in this backup.');
  if (params.apply) {
    for (const doc of documents) await params.db.doc(doc.path).set(decodeValue(doc.data, params.db));
  }
  return { apply: Boolean(params.apply), documents: documents.length };
}
