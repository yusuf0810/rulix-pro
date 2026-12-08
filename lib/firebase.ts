
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBcNZqNYgsvpEn5vLLdT8XMR-GstnxJVCs",
  authDomain: "rulix-pro.firebaseapp.com",
  projectId: "rulix-pro",
  storageBucket: "rulix-pro.firebasestorage.app",
  messagingSenderId: "298931700683",
  appId: "1:298931700683:web:a75bc56ef976f8a9326c4e",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
