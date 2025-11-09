// firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBE0Dcl1FD5n8p_tLM8JNWxRkFu_8EhOLg",
  authDomain: "ai-mood-journal-670e2.firebaseapp.com",
  projectId: "ai-mood-journal-670e2",
  storageBucket: "ai-mood-journal-670e2.firebasestorage.app",
  messagingSenderId: "296688660223",
  appId: "1:296688660223:web:909dd4372747231c0926ca",
  measurementId: "G-6J712GP8E1"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
