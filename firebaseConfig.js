// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC-EiStw8_-bksDJqSj-mHNS1gch6Dzu2k",
  authDomain: "fitnest-ac808.firebaseapp.com",
  projectId: "fitnest-ac808",
  storageBucket: "fitnest-ac808.firebasestorage.app",
  messagingSenderId: "422013607563",
  appId: "1:422013607563:web:62e2c50b46fdc483bcbe8e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)