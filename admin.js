import {
    addSportsCategory, updateSportsCategory, deleteSportsCategory,
    addCity, updateCity, deleteCity,
    addArea, updateArea, deleteArea
} from '../admin.js';
import { db } from '../firebase-config.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.2.0/firebase-firestore.js";

// admin.js

const loginForm = document.getElementById("adminLoginForm");
const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");
const statusText = document.getElementById("adminStatus");
const categoryName = document.getElementById("categoryName");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("adminEmail").value;
    const password = document.getElementById("adminPassword").value;

    // 🔐 Hardcoded Admin logic for simplicity, or replace with Auth if needed
    if (email === "admin@sportsbuddy.com" && password === "admin123") {
        loginSection.style.display = "none";
        dashboardSection.style.display = "block";
        statusText.textContent = "";

        // Load data on successful login
        loadCategories();
        loadCities();
        loadAreas();
        loadSportsEventsAdmin();
    } else {
        statusText.textContent = "Invalid admin credentials";
    }
});

// Add Category
document.getElementById("addCategoryBtn").addEventListener("click", async () => {
    const category = categoryName.value.trim();
    if (category) {
        await addSportsCategory(category);
        categoryName.value = "";
        loadCategories();
    }
});

// Add City
document.getElementById("addCityBtn").addEventListener("click", async () => {
    const cityInput = document.getElementById("cityName");
    const city = cityInput.value.trim();
    if (city) {
        await addCity(city);
        cityInput.value = "";
        loadCities();
    }
});

// Add Area
document.getElementById("addAreaBtn").addEventListener("click", async () => {
    const areaInput = document.getElementById("areaName");
    const area = areaInput.value.trim();
    if (area) {
        await addArea(area);
        areaInput.value = "";
        loadAreas();
    }
});

// Load lists
async function loadCategories() {
    const list = document.getElementById("categoryList");
    list.innerHTML = "Loading...";
    const snap = await getDocs(collection(db, "sportsCategories"));
    list.innerHTML = "";
    snap.forEach(doc => {
        const d = doc.data();
        list.innerHTML += `<div style="display:flex; justify-content:space-between; margin-bottom: 5px;">
            <span>${d.name}</span>
            <div>
                <button onclick="window.editCategory('${doc.id}', '${d.name}')" style="background:#007bff; color:white; border:none; border-radius:3px; padding:2px 5px; cursor:pointer;">Edit</button>
                <button onclick="window.delCategory('${doc.id}')" style="background:#dc3545; color:white; border:none; border-radius:3px; padding:2px 5px; cursor:pointer;">Del</button>
            </div>
        </div>`;
    });
}

window.editCategory = async (id, oldName) => {
    const newName = prompt("Enter new category name:", oldName);
    if (newName && newName !== oldName) {
        await updateSportsCategory(id, newName);
        loadCategories();
    }
};

window.delCategory = async (id) => {
    if (confirm("Delete category?")) {
        await deleteSportsCategory(id);
        loadCategories();
    }
};

async function loadCities() {
    const list = document.getElementById("cityList");
    list.innerHTML = "Loading...";
    const snap = await getDocs(collection(db, "cities"));
    list.innerHTML = "";
    snap.forEach(doc => {
        const d = doc.data();
        list.innerHTML += `<div style="display:flex; justify-content:space-between; margin-bottom: 5px;">
            <span>${d.name}</span>
            <div>
                <button onclick="window.editCity('${doc.id}', '${d.name}')" style="background:#007bff; color:white; border:none; border-radius:3px; padding:2px 5px; cursor:pointer;">Edit</button>
                <button onclick="window.delCity('${doc.id}')" style="background:#dc3545; color:white; border:none; border-radius:3px; padding:2px 5px; cursor:pointer;">Del</button>
            </div>
        </div>`;
    });
}

window.editCity = async (id, oldName) => {
    const newName = prompt("Enter new city name:", oldName);
    if (newName && newName !== oldName) {
        await updateCity(id, newName);
        loadCities();
    }
};

window.delCity = async (id) => {
    if (confirm("Delete city?")) {
        await deleteCity(id);
        loadCities();
    }
};

async function loadAreas() {
    const list = document.getElementById("areaList");
    list.innerHTML = "Loading...";
    const snap = await getDocs(collection(db, "areas"));
    list.innerHTML = "";
    snap.forEach(doc => {
        const d = doc.data();
        list.innerHTML += `<div style="display:flex; justify-content:space-between; margin-bottom: 5px;">
            <span>${d.name}</span>
            <div>
                <button onclick="window.editArea('${doc.id}', '${d.name}')" style="background:#007bff; color:white; border:none; border-radius:3px; padding:2px 5px; cursor:pointer;">Edit</button>
                <button onclick="window.delArea('${doc.id}')" style="background:#dc3545; color:white; border:none; border-radius:3px; padding:2px 5px; cursor:pointer;">Del</button>
            </div>
        </div>`;
    });
}

window.editArea = async (id, oldName) => {
    const newName = prompt("Enter new area name:", oldName);
    if (newName && newName !== oldName) {
        await updateArea(id, newName);
        loadAreas();
    }
};

window.delArea = async (id) => {
    if (confirm("Delete area?")) {
        await deleteArea(id);
        loadAreas();
    }
};

// --- SPORTS EVENTS (Admin functionality to DELETE sports events) ---
import { deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.2.0/firebase-firestore.js";
import { logAction } from '../logger.js';

async function loadSportsEventsAdmin() {
    const list = document.getElementById("admin-event-list");
    list.innerHTML = "Loading events...";
    const snap = await getDocs(collection(db, "sportsEvents"));
    list.innerHTML = "";
    if (snap.empty) {
        list.innerHTML = "<p class='subtitle'>No events available</p>";
        return;
    }
    snap.forEach(document => {
        const data = document.data();
        list.innerHTML += `<div style="display:flex; justify-content:space-between; margin-bottom: 10px; background: #fff; padding: 10px; border-radius: 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
            <div>
                <strong>${data.name}</strong><br>
                <small>${data.location} | ${data.category}</small>
            </div>
            <div>
                <button onclick="window.delEvent('${document.id}')" style="background:#dc3545; color:white; border:none; border-radius:3px; padding:5px 10px; cursor:pointer;">Delete Event</button>
            </div>
        </div>`;
    });
}

window.delEvent = async (id) => {
    if (confirm("Delete this sports event system-wide?")) {
        try {
            await deleteDoc(doc(db, "sportsEvents", id));
            logAction(`Admin deleted sports event ID: ${id}`, "admin");
            alert("Event deleted successfully!");
            loadSportsEventsAdmin();
        } catch (error) {
            console.error(error);
            alert("Error deleting event");
        }
    }
};

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
    location.reload();
});
