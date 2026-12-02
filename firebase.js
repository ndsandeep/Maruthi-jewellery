// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDRy13SLHueMk3Vlj_OjL0A6NbariwApQo",
    authDomain: "maruti-jewellers-89655.firebaseapp.com",
    projectId: "maruti-jewellers-89655",
    storageBucket: "maruti-jewellers-89655.firebasestorage.app",
    messagingSenderId: "192505849138",
    appId: "1:192505849138:web:7fb55e7389f092126ce32b",
    measurementId: "G-SR0KP9YV0Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);