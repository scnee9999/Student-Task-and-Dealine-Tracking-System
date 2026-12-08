
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDdnvfGc3PFXeb5t2Pae6Q84ZZjQA-sjd8",
  authDomain: "task-and-deadline-tracking.firebaseapp.com",
  projectId: "task-and-deadline-tracking",
  storageBucket: "task-and-deadline-tracking.firebasestorage.app",
  messagingSenderId: "1054199131916",
  appId: "1:1054199131916:web:37d958a2b23403bf172329",
  measurementId: "G-284RGPXF39"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
