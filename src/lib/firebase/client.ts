
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "studio-9147412530-37d8d",
  "appId": "1:841363893555:web:b81c7b133579092cbe6246",
  "storageBucket": "studio-9147412530-37d8d.firebasestorage.app",
  "apiKey": "AIzaSyAkAJ2jl0fWhUgqb2CjdA0g3NefREFnDZY",
  "authDomain": "studio-9147412530-37d8d.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "841363893555"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };
