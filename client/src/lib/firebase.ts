import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "trippai-a288e.firebaseapp.com",
  projectId: "trippai-a288e",
  storageBucket: "trippai-a288e.firebasestorage.app",
  messagingSenderId: "1023754738882",
  appId: "1:1023754738882:web:c5037d3cc27b27aea16f5b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export {auth, provider}