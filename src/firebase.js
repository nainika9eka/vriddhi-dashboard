import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

  const firebaseConfig = {
  apiKey: "AIzaSyAgtywwzRNAHzsLEtFwvOSfG3tEoBX40jM",
  authDomain: "vriddhi-sports.firebaseapp.com",
  projectId: "vriddhi-sports",
  storageBucket: "vriddhi-sports.firebasestorage.app",
  messagingSenderId: "660992501057",
  appId: "1:660992501057:web:b9011b8c6f90f16c53adc0"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth =getAuth(app);