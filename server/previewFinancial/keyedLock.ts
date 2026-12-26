export type WithLock = <T>(key: string, fn: () => Promise<T>) => Promise<T>;

/**
 * Runs work with the same key one at a time, within this process. The server's own lock is not
 * used because it writes to Firestore, which this preview must never do.
 */
export function createKeyedLock(): WithLock {
  const tails = new Map<string, Promise<unknown>>();
  return (key, fn) => {
    const run = (tails.get(key) ?? Promise.resolve()).then(fn);
    const tail = run.then(
      () => undefined,
      () => undefined
    );
    tails.set(key, tail);
    void tail.then(() => {
      if (tails.get(key) === tail) tails.delete(key);
    });
    return run;
  };
}
