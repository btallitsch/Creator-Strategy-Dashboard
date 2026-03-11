// src/firebase/config.js
// Initialises the Firebase app using environment variables.
// Copy .env.example → .env and fill in your project values.

import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
};

// Validate that env vars are present (fail loudly in dev)
if (import.meta.env.DEV) {
  const missing = Object.entries(firebaseConfig)
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (missing.length > 0) {
    console.error(
      '[Firebase] Missing environment variables:\n' +
      missing.map(k => `  • VITE_${k.replace(/([A-Z])/g, '_$1').toUpperCase()}`).join('\n') +
      '\n\nCopy .env.example → .env and fill in your Firebase project values.',
    );
  }
}

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

// Optional: force account selection every time with Google
googleProvider.setCustomParameters({ prompt: 'select_account' });
