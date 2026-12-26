import { expect, it, vi } from 'vitest';

/** The real Firestore SDK with its network switched off, so nothing here can reach a server. */
vi.mock('../firebase', async () => {
  const { initializeApp } = await import('firebase/app');
  const { disableNetwork, getFirestore } = await import('firebase/firestore');
  const db = getFirestore(initializeApp({ projectId: 'demo-offline', apiKey: 'demo' }));
  await disableNetwork(db);
  return { db, auth: { currentUser: null } };
});

import { collection, getDocs, limit, query } from 'firebase/firestore';
import {
  fetchReadOnlyCreatorStudioSummary,
  fetchReadOnlyEconomyLedger,
  fetchReadOnlyEconomySummary,
} from '../economyReadOnlyFallback';
import { db } from '../firebase';

it('the SDK answers an offline list query with an empty cached result instead of an error', async () => {
  const snap = await getDocs(query(collection(db, 'users', 'alice', 'campaignClaims'), limit(5)));
  expect([snap.docs.length, snap.metadata.fromCache]).toEqual([0, true]);
});

it('reports every source as unavailable while Firestore is offline', async () => {
  const [summary, ledger, studio] = await Promise.all([
    fetchReadOnlyEconomySummary('alice'),
    fetchReadOnlyEconomyLedger('alice'),
    fetchReadOnlyCreatorStudioSummary('alice'),
  ]);
  expect(Object.values(summary.readOnlyAvailability!).filter(Boolean)).toEqual([]);
  expect(Object.values(ledger.availability!).filter(Boolean)).toEqual([]);
  expect([studio.applicationAvailable, studio.earningsHistoryAvailable, studio.withdrawalsAvailable]).toEqual([
    false, false, false,
  ]);
});
