// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAFiL0Me2mFFzUdu3qzT0oTjdCW7xpVDf8",
  authDomain: "ai-trip-planner-a16d7.firebaseapp.com",
  projectId: "ai-trip-planner-a16d7",
  storageBucket: "ai-trip-planner-a16d7.firebasestorage.app",
  messagingSenderId: "854977641968",
  appId: "1:854977641968:web:ded4fd07ab8ed569c93135",
  measurementId: "G-EG92TZZ0P3"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);