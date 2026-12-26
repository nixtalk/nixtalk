import { deleteField, doc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';

type ParticipantMap = Record<string, Record<string, any>>;

const cleanedConversationIds = new Set<string>();

/** Older conversations stored emails. They are removed before the app sees the data. */
export function withoutParticipantEmails<T extends { participants?: any }>(conversation: T): T {
  const participants = conversation.participants as ParticipantMap | undefined;
  if (!participants || !Object.values(participants).some(entry => entry && 'email' in entry)) {
    return conversation;
  }
  const cleaned: ParticipantMap = {};
  for (const [uid, entry] of Object.entries(participants)) {
    const { email: _email, ...rest } = entry || {};
    cleaned[uid] = rest;
  }
  return { ...conversation, participants: cleaned };
}

/** In a direct chat either person may remove both emails. In a group each member may remove only their own. */
export function findRemovableEmailOwners(
  conversation: { isGroup?: boolean; participants?: any },
  uid: string
): string[] {
  const participants = (conversation.participants || {}) as ParticipantMap;
  return Object.keys(participants).filter(
    key => participants[key] && 'email' in participants[key] && (key === uid || conversation.isGroup === false)
  );
}

/** Deletes stored emails once per conversation and session. A failure never affects the chat. */
export async function removeStoredParticipantEmails(
  conversationId: string,
  conversation: { isGroup?: boolean; participants?: any },
  uid: string
): Promise<void> {
  const owners = findRemovableEmailOwners(conversation, uid);
  if (owners.length === 0 || cleanedConversationIds.has(conversationId)) return;
  cleanedConversationIds.add(conversationId);
  try {
    await updateDoc(
      doc(db, 'conversations', conversationId),
      Object.fromEntries(owners.map(owner => [`participants.${owner}.email`, deleteField()]))
    );
  } catch (err) {
    console.warn('[Privacy]: Stored participant email could not be removed:', err);
  }
}
