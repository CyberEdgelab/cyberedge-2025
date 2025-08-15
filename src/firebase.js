// Import Firebase SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// import { getAnalytics } from "firebase/analytics"; // Optional for web tracking

// ✅ Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDL-pXFQH9d-kBVmMDcKOwSPl_fJLKUVD8",
  authDomain: "cyberedgelabs.firebaseapp.com",
  projectId: "cyberedgelabs",
  storageBucket: "cyberedgelabs.firebasestorage.app",
  messagingSenderId: "1073031664724",
  appId: "1:1073031664724:web:47c856d909a8cac0f589c1"
};


// ✅ Initialize Firebase once
const app = initializeApp(firebaseConfig);

// ✅ Initialize Auth & Firestore
const auth = getAuth(app);
const db = getFirestore(app);

// Optional: Initialize Analytics (only in browser)
// const analytics = getAnalytics(app);

// ✅ Export for use in other files
export { app, auth, db };
