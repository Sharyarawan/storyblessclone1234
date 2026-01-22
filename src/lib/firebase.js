import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDkApcAriF70rJf8nZdDz6Pn5IFiqnl8lA",
  authDomain: "storybless-e0bea.firebaseapp.com",
  projectId: "storybless-e0bea",
  storageBucket: "storybless-e0bea.firebasestorage.app",
  messagingSenderId: "950309272156",
  appId: "1:950309272156:web:b8a4aa73dc44573ea10499"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
