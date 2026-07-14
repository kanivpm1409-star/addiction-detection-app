import { initializeApp } from "firebase/app";

import {
  getAuth
} from "firebase/auth";

import {
  getFirestore
} from "firebase/firestore";

import {
  getStorage
} from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAcT2ykzaiNlW5F3HTtmrHq_cHz_9BXhEM",
  authDomain: "reclaim-recovery-a0ccf.firebaseapp.com",
  projectId: "reclaim-recovery-a0ccf",
  storageBucket: "reclaim-recovery-a0ccf.firebasestorage.app",
  messagingSenderId: "199436651269",
  appId: "1:199436651269:web:655e2dce81eb226858056c"
};

const app = initializeApp(firebaseConfig);

export const auth =
  getAuth(app);

export const db =
  getFirestore(app);

export const storage =
  getStorage(app);

export default app;