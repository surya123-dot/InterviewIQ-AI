
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-1f09c.firebaseapp.com",
  projectId: "interviewiq-1f09c",
  storageBucket: "interviewiq-1f09c.firebasestorage.app",
  messagingSenderId: "751794771680",
  appId: "1:751794771680:web:117fcd6cae09bf99bd2285"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
