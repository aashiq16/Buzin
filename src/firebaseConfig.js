// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries


// Your web app's Firebase configuration

// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {

  apiKey: "AIzaSyAoVlumhl4995a2p4ppms89rSY1_aNVq8g",

  authDomain: "be-socin.firebaseapp.com",

  projectId: "be-socin",

  storageBucket: "be-socin.firebasestorage.app",

  messagingSenderId: "531038474527",

  appId: "1:531038474527:web:63986ac598be3ce6a8602a",

  measurementId: "G-FMRMGV0R7E"

};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);