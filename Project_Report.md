# Detailed Project Report: Sports Buddy

## 1. Project Title
**Sports Buddy**

## 2. Problem Statement
The user of the Sports Buddy application will upload details on various sports information, locations, and times that are held near the user's location. Sports Buddy is intended to be the world's largest sports matching site, helping millions of pairings. It allows individuals to grow their network, make new acquaintances, meet locals while traveling, and locate sports buddies for over N sports. Creating this application aids users in forming genuine, meaningful interactions outside of their immediate social circles effortlessly.

## 3. System Modules
- **User Module**
- **Admin Module**

## 4. Technologies
- HTML
- CSS
- JavaScript
- Firebase (Auth, Firestore)

## 5. Domain
**Sports Application / Social Networking**

## 6. Project Difficulties Level
**Medium**

## 7. Features Detailed

### User
1. **Register**: Users can securely register creating an account using an email and password.
2. **Login & Password Reset**: Secure sign-in features.
3. **Add Sports Events**: Users can post specific names, times, and categories of sports occurrences.
4. **Update / Delete Sports Events**: Users have control over their submitted events, giving them the ability to delete entries.

### Admin
1. **Admin Login**: Separate administrative portal for system management.
2. **Add / Update Sports Category**: Comprehensive management of system-wide sports types.
3. **Add / Update City**: Manage locations where matches can occur globally/nationally.
4. **Add / Update / Delete Area**: Granularly manage local regions for sporting hubs.
5. **Delete Sports**: Absolute control over the events ecosystem.

## 8. Evaluation Metrics Checklist

- **Modular Code**: The application strictly separates presentation (`.html`), styles (`.css`), and functionality into distinct files (`js/admin.js`, `user.js`, `auth.js`, `events.js`, `logger.js`).
- **Safe**: Code operates in isolation using ES6 scope limitations. Firebase interactions use validated connections.
- **Testable**: Modules are abstracted into pure/atomic functions making them individually testable.
- **Maintainable**: Expanding to new features (e.g., add new Dashboard metric) requires modifying only distinct components over re-writing monoliths.
- **Portable**: Runs uniformly on Windows, Mac, or Linux given it relies entirely on cross-platform browser standards.
- **Firebase Database**: Deployed and configured with Google Firestore.
- **Logging**: Integrated a dedicated `logger.js` module enforcing console logs globally across modules whenever actions (Register, Login, Add Event, Delete Category) manifest.

## 9. Next Steps
- Commit files and push them to a **Public GitHub Repository**.
- Share the repository link upon final project submission.
