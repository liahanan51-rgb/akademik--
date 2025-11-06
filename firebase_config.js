import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBZc-HSbz3pZS_3MLAwVTDixgEFTH9HXXI",
  authDomain: "input-nilai-mahasiswa-82c4d.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-82c4d",
  storageBucket: "input-nilai-mahasiswa-82c4d.firebasestorage.app",
  messagingSenderId: "276583830501",
  appId: "1:276583830501:web:ca2d9476c55635bb8c950c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

console.log("Firebase initialized successfully");

export { db };