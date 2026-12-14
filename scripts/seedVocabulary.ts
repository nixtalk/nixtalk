import { initializeApp } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const adminApp = initializeApp({
  projectId: firebaseConfig.projectId,
});

async function seedVocabularyMaster() {
  const db = getFirestore(adminApp, firebaseConfig.firestoreDatabaseId);
  const masterCollection = db.collection('vocabulary_master');
  
  const vocabData = [
    {
      wordOrPhrase: 'El pasaporte',
      pronunciation: '[el pa-sa-POR-te]',
      partOfSpeech: 'noun',
      meaning: 'Passport',
      language: 'Spanish',
      level: 'A1',
      exampleSentence: 'Por favor, presente su pasaporte.',
      exampleTranslation: 'Please present your passport.',
      source: 'demo_data',
    },
    {
      wordOrPhrase: 'La maleta',
      pronunciation: '[la ma-LE-ta]',
      partOfSpeech: 'noun',
      meaning: 'Suitcase',
      language: 'Spanish',
      level: 'A1',
      exampleSentence: 'Tengo dos maletas.',
      exampleTranslation: 'I have two suitcases.',
      source: 'demo_data',
    }
  ];

  let importedCount = 0;
  for (const item of vocabData) {
    const vocabId = `master_${item.wordOrPhrase.toLowerCase().replace(/\s+/g, '_')}`;
    const docRef = masterCollection.doc(vocabId);
    await docRef.set({
      ...item,
      createdAt: FieldValue.serverTimestamp(),
    }, { merge: true });
    importedCount++;
  }

  console.log(`[Seed Vocabulary]: Successfully imported ${importedCount} records.`);
  process.exit(0);
}

seedVocabularyMaster().catch(err => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
