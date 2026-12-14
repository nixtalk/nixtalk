import { collection, getDocs, query, collectionGroup } from 'firebase/firestore';
import { db } from '../src/lib/firebase';

async function auditLegacyData() {
  console.log('Auditing legacy data...');
  const collections = ['vocabulary_wishlist', 'quizResults', 'sessions'];
  
  for (const colName of collections) {
    const colGroup = collectionGroup(db, colName);
    const snap = await getDocs(colGroup);
    
    let total = 0;
    let missingCodes = 0;
    
    snap.forEach(d => {
      total++;
      const data = d.data();
      if (!data.targetLanguageCode || !data.nativeLanguageCode) {
        missingCodes++;
      }
    });
    
    console.log(`Collection: ${colName}, Total: ${total}, Missing Codes: ${missingCodes}`);
  }
}

auditLegacyData().catch(console.error);
