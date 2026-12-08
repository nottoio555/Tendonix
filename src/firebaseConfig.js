// src/firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";  // ✅ เพิ่มบรรทัดนี้
import { getFirestore } from "firebase/firestore";  // ✅ Firestore
import { getStorage } from 'firebase/storage';


const firebaseConfig = {
    apiKey: "AIzaSyB7AA1zhfUKQiiTv06vYGh9D-z41VkVA1U",
    authDomain: "cpe121-430c2.firebaseapp.com",
    projectId: "cpe121-430c2",
    storageBucket: "cpe121-430c2.appspot.com",
    messagingSenderId: "662670836693",
    appId: "1:662670836693:web:103e64b77919bfaf33335c",
    measurementId: "G-RZVJQC0Q3H"
  };
  

const app = initializeApp(firebaseConfig);

// ✅ เพิ่มการ export auth ตรงนี้
export const auth = getAuth(app);
export const db = getFirestore(app);  // ✅ เพิ่มบรรทัดนี้
export const storage = getStorage(app);   

