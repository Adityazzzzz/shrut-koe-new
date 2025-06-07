import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

if (!process.env.FIREBASE_PROJECT_ID || 
    !process.env.FIREBASE_CLIENT_EMAIL || 
    !process.env.FIREBASE_PRIVATE_KEY) {
    throw new Error('Missing Firebase Admin environment variables');
}

const firebaseAdminConfig = {
    credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    })
};

if (!getApps().length) {
    try {
        initializeApp(firebaseAdminConfig);
    } catch (error) {
        console.error('Error initializing Firebase Admin:', error);
        throw error;
    }
}

const auth = getAuth();
const db = getFirestore();

export { auth, db };