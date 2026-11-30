/** Billets 22, 23 et 26 - Initialisation de Firebase, au premier appel seulement. */
import { initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { firebaseConfig, isFirebaseConfigured } from "./config.ts";

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

/** Billet 22 - l'application Firebase, initialisee une seule fois. */
export function getFirebaseApp(): FirebaseApp {
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase n'est pas configure : remplissez src/firebase/config.ts (billet 22).");
  }
  if (app) return app;

  // Billet 22 - initialisation unique : les appels suivants reutilisent la meme instance.
  app = initializeApp(firebaseConfig);
  return app;
}

/** Billet 23 - service d'authentification de cette application. */
export function getFirebaseAuth(): Auth {
  if (auth) return auth;

  // Billet 23 - le service d'authentification est rattache a l'application du billet 22.
  auth = getAuth(getFirebaseApp());
  return auth;
}

/** Billet 26 - base de donnees Firestore de cette application. */
export function getFirestoreDb(): Firestore {
  if (db) return db;

  // Billet 26 - la base Firestore est rattachee a l'application du billet 22.
  db = getFirestore(getFirebaseApp());
  return db;
}
