// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDQ-SMY9YqfeBfKHDVgLuICQz33u1wN8wc",
  authDomain: "app-cemas.firebaseapp.com",
  projectId: "app-cemas",
  storageBucket: "app-cemas.firebasestorage.app",
  messagingSenderId: "453416202648",
  appId: "1:453416202648:web:04491a81f36d9ceb54bbed",
  measurementId: "G-XDLHGDML10"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);