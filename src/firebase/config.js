// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firebase";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBvOeFv19qgArQNxyDD-gRmmGhOBTzOp-I",
  authDomain: "miniblog-2a8c8.firebaseapp.com",
  projectId: "miniblog-2a8c8",
  storageBucket: "miniblog-2a8c8.firebasestorage.app",
  messagingSenderId: "1017767244415",
  appId: "1:1017767244415:web:05f49eaafead1b88e8054a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export {db};