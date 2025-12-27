import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyCYlXqUBoJBcgkRBPqbkx0jUiLXvJUxyCE",
  authDomain: "walletbuddy-d7c81.firebaseapp.com",
  projectId: "walletbuddy-d7c81",
  storageBucket: "walletbuddy-d7c81.firebasestorage.app",
  messagingSenderId: "796181844318",
  appId: "1:796181844318:web:fff9b48b3b3895bcabbfcf"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
});


