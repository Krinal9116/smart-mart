// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD4lYI6AwsP2K-cxpZEKKjDG6qlUH-SL4I",
  authDomain: "mybharat-app-7848a.firebaseapp.com",
  projectId: "mybharat-app-7848a",
  storageBucket: "mybharat-app-7848a.firebasestorage.app",
  messagingSenderId: "359973160363",
  appId: "1:359973160363:web:c594d95f298d003b3dfeee",
  measurementId: "G-R6RG0JXJ6S"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const fireDB = getFirestore(app);