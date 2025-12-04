// Firebase configuration and initialization...!

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // for authentication
import { getFirestore } from "firebase/firestore"; // for firestore database
import { getStorage } from "firebase/storage"; // for firebase storage

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBJ-21dC-r_XnoDNA1GparihdbhtLTJyZ4",
  authDomain: "react-login-signup-auth-a75fd.firebaseapp.com",
  projectId: "react-login-signup-auth-a75fd",
  storageBucket: "react-login-signup-auth-a75fd.firebasestorage.app",
  messagingSenderId: "527168826898",
  appId: "1:527168826898:web:e8ce6f622b3609041932cb",
  measurementId: "G-2K2J9KPSTP",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Authentication
const auth = getAuth(app);

// Database
const db = getFirestore(app);

export { app, auth, db };
