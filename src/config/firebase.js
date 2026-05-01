import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// TODO: Replace with your actual Firebase config object
// You can get this from the Firebase Console -> Settings -> General -> Your apps
const firebaseConfig = {
  apiKey: "AIzaSyAWuPE17Uk8V9AElzCNN6NKcKKKrFynUqc",
  authDomain: "foodieexpress-a37bd.firebaseapp.com",
  projectId: "foodieexpress-a37bd",
  storageBucket: "foodieexpress-a37bd.firebasestorage.app",
  messagingSenderId: "1050373571820",
  appId: "1:1050373571820:web:7e40235102046472f33825"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth explicitly supporting React Native persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// Initialize Firestore
export const db = getFirestore(app);

export default app;
