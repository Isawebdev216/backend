// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDo7JGcdWtjDtbWcgQQMHiQWy8FQy_pw2Q",
  authDomain: "isaweb-c2247.firebaseapp.com",
  projectId: "isaweb-c2247",
  storageBucket: "isaweb-c2247.firebasestorage.app",
  messagingSenderId: "949507283800",
  appId: "1:949507283800:web:1e8b790f6e2d0ccb0c632d",
  measurementId: "G-FHVPXD9BH1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();