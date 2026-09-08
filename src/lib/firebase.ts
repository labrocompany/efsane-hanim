import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import {
  getFirestore,
  initializeFirestore,
  type Firestore,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBAIQ2VkkwL0pHrNtcV23d6_O4uW43ErnY",
  authDomain: "efsane-hanim-admin.firebaseapp.com",
  projectId: "efsane-hanim-admin",
  storageBucket: "efsane-hanim-admin.firebasestorage.app",
  messagingSenderId: "295626159312",
  appId: "1:295626159312:web:c77c31a76544f115079ad5",
};

function getFirebaseApp(): FirebaseApp {
  const apps = getApps();
  return apps.length > 0 ? apps[0] : initializeApp(firebaseConfig);
}

export function getFirebaseAuth(): Auth {
  return getAuth(getFirebaseApp());
}

let firestoreInstance: Firestore | null = null;

export function getFirebaseDb(): Firestore {
  if (firestoreInstance) return firestoreInstance;
  const app = getFirebaseApp();
  try {
    firestoreInstance = initializeFirestore(app, {
      experimentalForceLongPolling: true,
    });
  } catch {
    firestoreInstance = getFirestore(app);
  }
  return firestoreInstance;
}
