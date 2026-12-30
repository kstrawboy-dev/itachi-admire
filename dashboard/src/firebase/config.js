import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBXUt41YypDyJC00-zAKQknXyU-GfDTYHc",
  authDomain: "itachi-admire.firebaseapp.com",
  databaseURL: "https://itachi-admire-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "itachi-admire",
  storageBucket: "itachi-admire.firebasestorage.app",
  messagingSenderId: "438542450418",
  appId: "1:438542450418:web:3b2d19e58737ec20ad5a6b"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);
