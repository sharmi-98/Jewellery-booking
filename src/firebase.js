
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDvlw0xNvFsJNVTMa5EK5yyrRTax8pqdHk",
  authDomain: "sharmi-store.firebaseapp.com",
  projectId: "sharmi-store",
  storageBucket: "sharmi-store.firebasestorage.app",
  messagingSenderId: "637850526344",
  appId: "1:637850526344:web:3f71c9370288132e19353d",
  measurementId: "G-7NDTPR39BT"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
