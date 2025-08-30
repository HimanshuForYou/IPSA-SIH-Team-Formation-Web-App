import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/database';

// TODO: Replace the following with your app's Firebase project configuration.
// See: https://firebase.google.com/docs/web/learn-more#config-object
const firebaseConfig = {
  apiKey: "AIzaSyCUOXnxz1_rWvcAVBXtmV-BCRp4dUwexUc",
  authDomain: "ipsa-sih-team-builder.firebaseapp.com",
  databaseURL: "https://ipsa-sih-team-builder-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "ipsa-sih-team-builder",
  storageBucket: "ipsa-sih-team-builder.firebasestorage.app",
  messagingSenderId: "122089833236",
  appId: "1:122089833236:web:34db3e518c984a721ab801",
  measurementId: "G-26MPPN0PS7"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = firebase.auth();
const db = firebase.database();

export { app, auth, db };
