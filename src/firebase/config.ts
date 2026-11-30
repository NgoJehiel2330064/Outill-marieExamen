/**
 * Billet 22 - Configuration Firebase. Console Firebase > Parametres du projet >
 * Vos applications > Web (</>) : coller ici les valeurs affichees.
 */
export const firebaseConfig = {
  apiKey:            "AIzaSyByw87e6BRUyCxWLVb47haboEIgRWAdrp8",
  authDomain:        "outil-marie-5f2c1.firebaseapp.com",
  projectId:         "outil-marie-5f2c1",
  storageBucket:     "outil-marie-5f2c1.firebasestorage.app",
  messagingSenderId: "104431852988",
  appId:             "1:104431852988:web:6dfc346e16a3666b6e9fb9"
};

/** Faux tant que la configuration est vide : l'application reste alors 100 % locale. */
export function isFirebaseConfigured(): boolean {
  return firebaseConfig.apiKey !== "";
}
