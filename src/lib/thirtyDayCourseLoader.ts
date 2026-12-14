import { ThirtyDayFullDayContent } from '../types/englishAcademy';

const dayContentCache = new Map<number, ThirtyDayFullDayContent>();
const batchPromiseCache = new Map<number, Promise<ThirtyDayFullDayContent[]>>();

function getBatchBucket(dayNumber: number): number | null {
  if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 30) {
    return null;
  }
  return Math.floor((dayNumber - 1) / 3);
}

async function importBatchByBucket(bucket: number): Promise<ThirtyDayFullDayContent[]> {
  switch (bucket) {
    case 0: {
      const mod = await import('./thirtyDay/days01to03');
      return mod.THIRTY_DAY_BATCH_01_03;
    }
    case 1: {
      const mod = await import('./thirtyDay/days04to06');
      return mod.THIRTY_DAY_BATCH_04_06;
    }
    case 2: {
      const mod = await import('./thirtyDay/days07to09');
      return mod.THIRTY_DAY_BATCH_07_09;
    }
    case 3: {
      const mod = await import('./thirtyDay/days10to12');
      return mod.THIRTY_DAY_BATCH_10_12;
    }
    case 4: {
      const mod = await import('./thirtyDay/days13to15');
      return mod.THIRTY_DAY_BATCH_13_15;
    }
    case 5: {
      const mod = await import('./thirtyDay/days16to18');
      return mod.THIRTY_DAY_BATCH_16_18;
    }
    case 6: {
      const mod = await import('./thirtyDay/days19to21');
      return mod.THIRTY_DAY_BATCH_19_21;
    }
    case 7: {
      const mod = await import('./thirtyDay/days22to24');
      return mod.THIRTY_DAY_BATCH_22_24;
    }
    case 8: {
      const mod = await import('./thirtyDay/days25to27');
      return mod.THIRTY_DAY_BATCH_25_27;
    }
    case 9: {
      const mod = await import('./thirtyDay/days28to30');
      return mod.THIRTY_DAY_BATCH_28_30;
    }
    default:
      return [];
  }
}

async function loadBatchBucket(bucket: number): Promise<ThirtyDayFullDayContent[]> {
  const existingPromise = batchPromiseCache.get(bucket);
  if (existingPromise) return existingPromise;

  const promise = importBatchByBucket(bucket)
    .then(days => {
      for (const day of days) {
        dayContentCache.set(day.dayNumber, day);
      }
      return days;
    })
    .catch(err => {
      batchPromiseCache.delete(bucket);
      throw err;
    });

  batchPromiseCache.set(bucket, promise);
  return promise;
}

/**
 * Dynamically loads a specific 30-Day English Programme day (1-30) with all 3 CEFR level lessons,
 * caching results cleanly in memory so subsequent views and level switches resolve instantaneously.
 */
export async function loadThirtyDayContent(
  dayNumber: number
): Promise<ThirtyDayFullDayContent | null> {
  const cached = dayContentCache.get(dayNumber);
  if (cached) return cached;

  const bucket = getBatchBucket(dayNumber);
  if (bucket === null) return null;

  const batch = await loadBatchBucket(bucket);
  return batch.find(d => d.dayNumber === dayNumber) || dayContentCache.get(dayNumber) || null;
}

export async function loadAllThirtyDayContent(): Promise<ThirtyDayFullDayContent[]> {
  const batches = await Promise.all(
    Array.from({ length: 10 }, (_, idx) => loadBatchBucket(idx))
  );
  return batches.flat().sort((a, b) => a.dayNumber - b.dayNumber);
}

export function clearThirtyDayCourseCache(): void {
  dayContentCache.clear();
  batchPromiseCache.clear();
}
