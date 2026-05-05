import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBd8PoMr-OBB50UsAlQLgSwr6FTWnmmwLc",
  authDomain: "atp2-92c8a.firebaseapp.com",
  projectId: "atp2-92c8a",
  storageBucket: "atp2-92c8a.firebasestorage.app",
  messagingSenderId: "420776901615",
  appId: "1:420776901615:web:e3433594592ee57ed5d41a",
  measurementId: "G-V96X5KQ7YE"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);