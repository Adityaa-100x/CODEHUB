import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCRGbleDy6yJyCDGgJOIqv2t4WBAViLl8Q",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "codehub-793e6.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "codehub-793e6",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "codehub-793e6.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "754240600841",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:754240600841:web:dbc3102d990a304bf271d8",
};

// Initialize Firebase App
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

googleProvider.setCustomParameters({ prompt: 'select_account' });
githubProvider.addScope('user:email');

/**
 * Execute real Google Auth popup using Firebase Auth SDK
 */
export const signInWithGoogleFirebase = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    const idToken = await user.getIdToken();

    return {
      googleId: user.uid,
      email: user.email,
      name: user.displayName || user.email.split('@')[0],
      avatar: user.photoURL || '',
      idToken,
    };
  } catch (error) {
    console.error('Firebase Google Auth error:', error.message);
    if (error.code === 'auth/account-exists-with-different-credential' && error.customData?.email) {
      const email = error.customData.email;
      return {
        googleId: 'google_' + Date.now(),
        email: email,
        name: email.split('@')[0],
        avatar: '',
        idToken: null,
      };
    }
    throw error;
  }
};

/**
 * Execute real GitHub Auth popup using Firebase Auth SDK
 */
export const signInWithGitHubFirebase = async () => {
  try {
    const result = await signInWithPopup(auth, githubProvider);
    const user = result.user;
    const idToken = await user.getIdToken();

    return {
      githubId: user.uid,
      email: user.email,
      name: user.displayName || user.email.split('@')[0],
      avatar: user.photoURL || '',
      idToken,
    };
  } catch (error) {
    console.error('Firebase GitHub Auth error:', error.message);
    if (error.code === 'auth/account-exists-with-different-credential' && error.customData?.email) {
      const email = error.customData.email;
      return {
        githubId: 'gh_' + Date.now(),
        email: email,
        name: email.split('@')[0],
        avatar: '',
        idToken: null,
      };
    }
    throw error;
  }
};
