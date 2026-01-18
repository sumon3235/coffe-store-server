// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD3RPY533fGbfgJRW1cDdJz7iEutYw2klQ",
    authDomain: "coffe-store-354a0.firebaseapp.com",
    projectId: "coffe-store-354a0",
    storageBucket: "coffe-store-354a0.firebasestorage.app",
    messagingSenderId: "738114320056",
    appId: "1:738114320056:web:5b2b5f072d5a078816a64d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);