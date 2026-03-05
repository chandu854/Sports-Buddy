import { db } from './firebase-config.js';
import { collection, addDoc, updateDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.2.0/firebase-firestore.js";
import { logAction } from './logger.js';

// Add a sports event
export async function addSportsEvent(name, location, time, category) {
    try {
        const docRef = await addDoc(collection(db, "sportsEvents"), {
            name,
            location,
            time,
            category
        });
        logAction(`Added sports event: ${name}`);
        return docRef.id;
    } catch (error) {
        console.error("Firebase Add Error:", error);
        throw error;
    }
}

// Update a sports event
export async function updateSportsEvent(eventId, updatedData) {
    try {
        const docRef = doc(db, "sportsEvents", eventId);
        await updateDoc(docRef, updatedData);
        logAction(`Updated sports event: ${eventId}`);
        alert("Event updated!");
    } catch (error) {
        console.error(error);
    }
}

// Delete a sports event
export async function deleteSportsEvent(eventId) {
    try {
        const docRef = doc(db, "sportsEvents", eventId);
        await deleteDoc(docRef);
        logAction(`Deleted sports event: ${eventId}`);
        alert("Event deleted!");
    } catch (error) {
        console.error(error);
    }
}
