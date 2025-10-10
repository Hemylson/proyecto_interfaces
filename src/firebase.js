import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Usa tus propias credenciales de Firebase aquí:
const firebaseConfig = {
  apiKey: "AIzaSyCgrXq6tnhTsjrT0O7h5QVGx5aYkcPZEqM",
  authDomain: "interfaces-caa14.firebaseapp.com",
  projectId: "interfaces-caa14",
  storageBucket: "interfaces-caa14.firebasestorage.app",
  messagingSenderId: "320411217583",
  appId: "1:320411217583:web:b626d66c4b7c146a656e5a"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);