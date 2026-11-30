// src\firebase\firebase.tsx

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD3wpOnMG6jUITLKD7Kk8JBF21ICQselKg",
  authDomain: "event-maker-sa.firebaseapp.com",
  projectId: "event-maker-sa",
  storageBucket: "event-maker-sa.firebasestorage.app",
  messagingSenderId: "1067426815331",
  appId: "1:1067426815331:web:70d924dfbb96a18c7b8756",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export const storage = getStorage(app);

export default app;