# Sports Buddy 🏆

Sports Buddy is an interactive web platform designed to be the world's largest sports matching site, connecting users with sports activities, events, and peers in their proximity. Whether you want to play football, join a local run club, or just make new friends over a game of tennis, Sports Buddy simplifies the process of finding and building networks on the go!

## Technologies Used
- **Frontend Core:** HTML5, CSS3, ES6 JavaScript
- **Backend & Database:** Google Firebase (Authentication & Cloud Firestore)

## Features & Modules

### User Module
- **Registration & Login**: Secure authentication flow utilizing Firebase Auth.
- **Forgot Password**: Ability to reset passwords seamlessly through Firebase.
- **Event Dashboard**: Users can discover events.
- **Manage Events**: Users can confidently Add, Read, Update, and Delete sports events dynamically over Firestore.
- **Nearby Events**: Uses geolocation data to prioritize sports events closest to the user.

### Admin Module
- **Admin Gateway**: Restricted, authorized access panel to manage the system.
- **Category Management**: Admins can Add, Edit, or Delete sports categories.
- **City Management**: Admins can Add, Edit, or Delete supported cities.
- **Area Management**: Admins can Add, Edit, or Delete distinct local regions/areas.

## Basic Workflow & Execution

### Prerequisites
1. Installed Node.js (for running local live servers if desired).
2. A modern web browser (Google Chrome, Firefox, Safari).
3. Active Internet Connection (to connect with Firebase services).

### Setup Instructions
1. Clone the repository to your local system:
   ```bash
   git clone <YOUR_GITHUB_REPO_LINK>
   cd "sports Buddy"
   ```
2. For testing locally, it is recommended to spin up a local server because standard `file://` protocols block ES6 modules natively:
   ```bash
   npx serve -l 3000
   ```
3. Open `http://localhost:3000` in your web browser.

### Application Workflow
1. **Homepage (`index.html`)**: General overview of the site. Can navigate to Login/Signup.
2. **Registration/Login (`login.html` & `registration.html`)**: Standard user onboarding.
3. **User Dashboard (`user-dashboard.html`)**: Once authenticated, users can immediately view their personalized feed and post new sports event meetups. Use the 'Delete' features to test Data Flow.
4. **Admin Panel (`admin.html`)**: Navigate directly to this page and log in with default admin credentials (`admin@sportsbuddy.com` / `admin123`). The dashboard allows for CRUD interactions mimicking a high-level content management system.
5. **Logging Mechanism**: All critical actions across modules dispatch timestamps and actions implicitly to `logger.js` which echoes to the dev console for safety and auditability tracking.

## Coding Standards & Design
- **Modular Code**: Code has been organized strictly into functional modules (`auth.js`, `admin.js`, `user.js`, `logger.js`) maintaining loose coupling and separation of concerns.
- **Safe & Testable**: The separation facilitates testing individual functions confidently.
- **Portable**: Operates efficiently across any OS executing standard modern browsers.

---
**Maintaining your Codebase & Submission Requirements:**
Remember to initialize Git and push this local repository to GitHub under a **Public** visibility setting so it can be evaluated securely based on the project requirements.
