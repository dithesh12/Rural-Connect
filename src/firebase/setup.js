// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDYlXBt0vf3ZIQBg3wdsX-Slh-TL8gVYZk",
  authDomain: "rural-connect-6b788.firebaseapp.com",
  projectId: "rural-connect-6b788",
  storageBucket: "rural-connect-6b788.firebasestorage.app",
  messagingSenderId: "560144088754",
  appId: "1:560144088754:web:af97eb25901b010d5ed3ab"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider(app)
export const database = getFirestore(app)
