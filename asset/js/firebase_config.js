// ============================================================================
// KONFIGURASI FIREBASE CLOUD (FIRESTORE DATABASE & AUTHENTICATION)
// ============================================================================
// 1. Buka https://console.firebase.google.com -> Buat project baru (misal: smpn02nalumsari)
// 2. Aktifkan Authentication (Email/Password) -> buat user admin di tab Users
// 3. Aktifkan Firestore Database -> Create database
// 4. Salin firebaseConfig dari Project Settings dan paste di bawah ini
// 5. Pastikan USE_FIREBASE = true agar web tersinkronisasi online ke semua perangkat!

export const USE_FIREBASE = true;

export const firebaseConfig = {
  apiKey: "PASTE_API_KEY_DISINI",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};
