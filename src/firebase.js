import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-analytics.js";
import { getFirestore, collection, getDocs, addDoc, onSnapshot, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyByyGxZRGP6LpC2etSj37QmX2CfWd1Bov4",
  authDomain: "smartbuy-guide-7d0da.firebaseapp.com",
  projectId: "smartbuy-guide-7d0da",
  storageBucket: "smartbuy-guide-7d0da.firebasestorage.app",
  messagingSenderId: "583635149270",
  appId: "1:583635149270:web:16a78ae7ce397010fe0477",
  measurementId: "G-05NVHJ1VHM"
};

const app = initializeApp(firebaseConfig);

export const analytics = getAnalytics(app);
export const db = getFirestore(app);
