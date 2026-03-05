// auth.js

import { getFirebaseApp, getAuthInstance } from "./firebase.js";

export async function signUpWithEmail(email, password) {
    const app = await getFirebaseApp();
    const auth = await getAuthInstance(app);

    const { createUserWithEmailAndPassword } = await import(
        "https://www.gstatic.com/firebasejs/10.2.0/firebase-auth.js"
    );

    return createUserWithEmailAndPassword(auth, email, password);
}

export async function loginWithEmail(email, password) {
    const app = await getFirebaseApp();
    const auth = await getAuthInstance(app);

    const { signInWithEmailAndPassword } = await import(
        "https://www.gstatic.com/firebasejs/10.2.0/firebase-auth.js"
    );

    return signInWithEmailAndPassword(auth, email, password);
}

export async function loginWithGoogle() {
    const app = await getFirebaseApp();
    const auth = await getAuthInstance(app);

    const { GoogleAuthProvider, signInWithPopup } = await import(
        "https://www.gstatic.com/firebasejs/10.2.0/firebase-auth.js"
    );

    const provider = new GoogleAuthProvider();
    return signInWithPopup(auth, provider);
}

export async function logoutUser() {
    const app = await getFirebaseApp();
    const auth = await getAuthInstance(app);

    const { signOut } = await import(
        "https://www.gstatic.com/firebasejs/10.2.0/firebase-auth.js"
    );

    return signOut(auth);
}
