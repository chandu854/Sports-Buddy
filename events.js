const mockEvents = [
  { id: 1, title: 'Sunday Football Meetup', sport: 'Football', date: '2025-12-14T09:00:00', location: 'Central Park', lat: 40.785091, lon: -73.968285 },
  { id: 2, title: 'Neighborhood Basketball', sport: 'Basketball', date: '2025-12-13T18:00:00', location: 'Riverside Court', lat: 40.800000, lon: -73.970000 },
  { id: 3, title: 'Morning Yoga Session', sport: 'Yoga', date: '2025-12-12T07:30:00', location: 'Green Meadow', lat: 40.780000, lon: -73.960000 },
  { id: 4, title: 'Weekend Tennis', sport: 'Tennis', date: '2025-12-20T10:00:00', location: 'Lakeside Courts', lat: 40.790000, lon: -73.980000 },
  { id: 5, title: 'City Run Club', sport: 'Running', date: '2025-12-11T06:30:00', location: 'Harbor Run', lat: 40.700000, lon: -74.010000 },
  { id: 6, title: 'Evening Cricket', sport: 'Cricket', date: '2025-12-15T19:00:00', location: 'East Side Oval', lat: 40.760000, lon: -73.950000 },
  { id: 7, title: 'Women Only Bootcamp', sport: 'Fitness', date: '2025-12-18T08:00:00', location: 'Rooftop Gym', lat: 40.770000, lon: -73.980000 },
  { id: 8, title: 'Family Badminton Day', sport: 'Badminton', date: '2025-12-21T11:00:00', location: 'Community Center', lat: 40.760500, lon: -73.975000 },
  { id: 9, title: 'Trail Mountain Biking', sport: 'Cycling', date: '2025-12-22T09:30:00', location: 'North Ridge Trails', lat: 40.820000, lon: -73.940000 },
  { id: 10, title: 'Pick-up Volleyball', sport: 'Volleyball', date: '2025-12-16T17:00:00', location: 'Beach Court', lat: 40.580000, lon: -73.840000 },
  { id: 11, title: 'Climbing Beginners', sport: 'Climbing', date: '2025-12-19T14:00:00', location: 'Boulder Gym', lat: 40.730000, lon: -73.995000 },
  { id: 12, title: 'Weekend Soccer Tournament', sport: 'Football', date: '2025-12-27T10:00:00', location: 'City Stadium', lat: 40.750000, lon: -73.990000 }
];

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371; // km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

async function getUserLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('No geolocation'));
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      (err) => reject(err),
      { timeout: 8000 }
    );
  });
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString();
}

async function renderEvents(onlyNearby = true) {
  const list = document.getElementById('event-list');
  if (!list) return;
  list.innerHTML = '<p style="color:var(--muted)">Loading events…</p>';
  // Try Firestore first if available
  let events = [];
  let user = null;
  try {
    user = await getUserLocation();
  } catch (e) {
    // ignore
  }

  try {
    const { getFirebaseApp, getFirestoreInstance, hasFirebaseConfig } = await import('../firebase-config.js');
    if (hasFirebaseConfig()) {
      const app = await getFirebaseApp();
      const db = await getFirestoreInstance(app);
      if (db) {
        const { collection, getDocs } = await import('https://www.gstatic.com/firebasejs/10.2.0/firebase-firestore.js');
        const q = collection(db, 'sportsEvents');
        const snap = await getDocs(q);
        events = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      }
    }
  } catch (e) {
    console.warn('Firestore read failed, falling back to mock', e);
  }

  if (!events || events.length === 0) {
    events = mockEvents.map(e => ({ ...e }));
  }

  if (user && onlyNearby) {
    events.forEach(e => { if (e.lat && e.lon) e.distance = haversineKm(user.lat, user.lon, e.lat, e.lon); });
    events = events.filter(e => !e.distance || e.distance <= 50).sort((a, b) => (a.distance || 9999) - (b.distance || 9999));
  } else if (user) {
    events.forEach(e => { if (e.lat && e.lon) e.distance = haversineKm(user.lat, user.lon, e.lat, e.lon); });
    events.sort((a, b) => (a.distance || 9999) - (b.distance || 9999));
  }

  if (events.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No events found.</p>';
    return;
  }

  list.innerHTML = '';
  events.forEach(e => {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
      <h4>${e.name || e.title}</h4>
      <div class="event-meta">${e.category || e.sport} • ${e.time || formatDate(e.date)}${e.distance ? ` • ${e.distance.toFixed(1)} km` : ''}</div>
      <div>${e.location}</div>
    `;
    list.appendChild(card);
  });
  // animate newly added event cards
  if (typeof animateCards === 'function') animateCards();
}

window.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('showAllEvents');
  if (btn) {
    let showingAll = false;
    btn.addEventListener('click', async () => {
      showingAll = !showingAll;
      btn.textContent = showingAll ? 'Show nearby only' : 'Show all events';
      await renderEvents(!showingAll);
    });
  }
  // wire add event form
  const addForm = document.getElementById('addEventForm');
  if (addForm) {
    addForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('ev_title').value;
      const sport = document.getElementById('ev_sport').value;
      const date = document.getElementById('ev_date').value;
      const location = document.getElementById('ev_location').value;
      const lat = parseFloat(document.getElementById('ev_lat').value) || null;
      const lon = parseFloat(document.getElementById('ev_lon').value) || null;
      const status = document.getElementById('addEventStatus');
      status.textContent = 'Adding...';
      try {
        const { getFirebaseApp, getFirestoreInstance, hasFirebaseConfig } = await import('../firebase-config.js');
        if (hasFirebaseConfig()) {
          const app = await getFirebaseApp();
          const db = await getFirestoreInstance(app);
          if (db) {
            const { collection, addDoc } = await import('https://www.gstatic.com/firebasejs/10.2.0/firebase-firestore.js');
            const docRef = await addDoc(collection(db, 'sportsEvents'), {
              name: title,
              category: sport,
              time: date,
              location,
              lat,
              lon
            });
            status.textContent = 'Event added (id: ' + docRef.id + ')';
            addForm.reset();
            await renderEvents(true);
            return;
          }
        }
      } catch (err) {
        console.warn('Add to Firestore failed', err);
      }
      // fallback: push to mockEvents array (ephemeral)
      mockEvents.push({ id: Date.now(), title, sport, date, location, lat, lon });
      status.textContent = 'Event added locally (not persisted)';
      addForm.reset();
      await renderEvents(false);
    });
  }

  // initial render: show nearby if possible
  renderEvents(true).catch(() => renderEvents(false));
});

// Small helper to stagger-add the `.animate-in` class to visible cards
function animateCards(stagger = 80) {
  const selectors = Array.from(document.querySelectorAll('.feature-card, .nav-card, .event-card'));
  if (!selectors.length) return;
  selectors.forEach((el, i) => {
    // remove if present so animations can run again
    el.classList.remove('animate-in');
    window.setTimeout(() => el.classList.add('animate-in'), i * stagger);
  });
}

// Run animation on initial load for static cards (features/nav)
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  // slight delay so DOM painted
  setTimeout(animateCards, 120);
} else {
  window.addEventListener('load', () => setTimeout(animateCards, 120));
}
