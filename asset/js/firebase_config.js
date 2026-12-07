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
  apiKey: "AIzaSyAiMB340TVjx8c0hB_ZgM0I0e9KgudIrv4",
  authDomain: "ezy-portofolio.firebaseapp.com",
  projectId: "ezy-portofolio",
  storageBucket: "ezy-portofolio.firebasestorage.app",
  messagingSenderId: "358919095150",
  appId: "1:358919095150:web:4db5042e3d8bc64c46b77f"
};
