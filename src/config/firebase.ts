import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyChD3VEpP5fCSqiegZ36QvSUF8Rixq1b4k',
  authDomain: 'terrabotanics-ba944.firebaseapp.com',
  projectId: 'terrabotanics-ba944',
  storageBucket: 'terrabotanics-ba944.firebasestorage.app',
  messagingSenderId: '430216448776',
  appId: '1:430216448776:web:39de15a68bd4b21a78babd',
  measurementId: 'G-PHGKFCXHDK',
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        getAnalytics(app);
      }
    })
    .catch(() => {
      // Analytics is optional and may be blocked by ad blockers or unsupported environments
    });
}
