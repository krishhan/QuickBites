import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAWuPE17Uk8V9AElzCNN6NKcKKKrFynUqc",
  authDomain: "foodieexpress-a37bd.firebaseapp.com",
  projectId: "foodieexpress-a37bd",
  storageBucket: "foodieexpress-a37bd.firebasestorage.app",
  messagingSenderId: "1050373571820",
  appId: "1:1050373571820:web:7e40235102046472f33825"
};


const app = initializeApp(firebaseConfig);


export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});


export const db = getFirestore(app);

export default app;
