// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBLSyIApRVk6RN-wsdtVL36oFFzso2bPmA",
  authDomain: "carrental-55b9c.firebaseapp.com",
  databaseURL: "https://carrental-55b9c-default-rtdb.firebaseio.com",
  projectId: "carrental-55b9c",
  storageBucket: "carrental-55b9c.firebasestorage.app",
  messagingSenderId: "1051545565327",
  appId: "1:1051545565327:web:fed7ce91e43ea347abd8fa",
  measurementId: "G-X2094KLM8R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

let analytics = null;
try {
  analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
} catch (error) {
  console.warn("Firebase Analytics failed to initialize (likely blocked by ad blocker):", error);
}

const db = getFirestore(app);

export { app, analytics, db };