// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Need hide this file
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCK3T5HhxVpDsz6H3TETB_hAc1EMxZ-LJk",
  authDomain: "gardening-a39f5.firebaseapp.com",
  projectId: "gardening-a39f5",
  storageBucket: "gardening-a39f5.firebasestorage.app",
  messagingSenderId: "1097963074925",
  appId: "1:1097963074925:web:9588d29700cca4db495664"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);