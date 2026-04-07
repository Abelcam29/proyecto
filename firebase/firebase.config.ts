// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBGwAyswzuNsuA5egxZ-8j7Ix2UmBTT-8Y",
  authDomain: "proyecto-9f530.firebaseapp.com",
  projectId: "proyecto-9f530",
  storageBucket: "proyecto-9f530.firebasestorage.app",
  messagingSenderId: "165776812788",
  appId: "1:165776812788:web:15c14cd326eef01ceecca1",
  measurementId: "G-MJ5R88TQB0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);