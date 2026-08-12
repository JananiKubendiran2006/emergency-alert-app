import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCfZcIQmvYYtSnl_o8bIzqlaSN4e3Bg3Dg",
  authDomain: "emergencyalertapp-ea2fe.firebaseapp.com",
  projectId: "emergencyalertapp-ea2fe",
  storageBucket: "emergencyalertapp-ea2fe.firebasestorage.app",
  messagingSenderId: "361864073753",
  appId: "1:361864073753:web:ad7c5bea112933457a1088",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);