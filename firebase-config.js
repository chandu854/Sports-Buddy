// firebase.js

export const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

export function hasFirebaseConfig() {
    return (
        firebaseConfig &&
        firebaseConfig.projectId &&
        firebaseConfig.projectId !== "YOUR_PROJECT_ID"
    );
}

let firebaseApp = null;
let firestoreDb = null;
let firebaseAuth = null;

export async function getFirebaseApp() {
    if (!hasFirebaseConfig()) return null;

    if (firebaseApp) return firebaseApp;

    try {
        const {
            initializeApp,
            getApps,
            getApp
        } = await import("https://www.gstatic.com/firebasejs/10.2.0/firebase-app.js");

        firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
        return firebaseApp;
    } catch (e) {
        console.warn("Firebase init failed", e);
        return null;
    }
}

export async function getFirestoreInstance(app) {
    if (!app) return null;
    if (firestoreDb) return firestoreDb;

    try {
        const { getFirestore } = await import(
            "https://www.gstatic.com/firebasejs/10.2.0/firebase-firestore.js"
        );
        firestoreDb = getFirestore(app);
        return firestoreDb;
    } catch (e) {
        console.warn("Get Firestore failed", e);
        return null;
    }
}

export async function getAuthInstance(app) {
    if (!app) return null;
    if (firebaseAuth) return firebaseAuth;

    try {
        const { getAuth } = await import(
            "https://www.gstatic.com/firebasejs/10.2.0/firebase-auth.js"
        );
        firebaseAuth = getAuth(app);
        return firebaseAuth;
    } catch (e) {
        console.warn("Get Auth failed", e);
        return null;
    }
}
