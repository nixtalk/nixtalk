import type { PrestigeView } from '../../server/previewFinancial/prestige';
import { auth } from './firebase';

/** Build-time switch for the preview card. It holds no secret and is off unless set to "true". */
export const PREVIEW_FINANCIAL_UI_ENABLED = import.meta.env.VITE_PREVIEW_FINANCIAL_UI === 'true';

/** The signed-in user's VIP and Holder standing, calculated by the server from the preview ledger. */
export async function fetchPreviewPrestige(): Promise<PrestigeView> {
  const token = await auth.currentUser?.getIdToken();
  if (!token) throw new Error('Authentication required. Please sign in again.');
  const res = await fetch('/api/preview-financial/prestige', { headers: { Authorization: `Bearer ${token}` } });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error || 'Preview standing is unavailable.');
  return data;
}
