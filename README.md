# 🏆 Vriddhi Sports Fest Dashboard

A real-time event operations dashboard for managing sports fixtures, live match scores, medical support details, and role-based administrative workflows.

---

## 📌 Overview

Vriddhi Sports Fest Dashboard is a web application designed to help event organizers efficiently manage sports events from a centralized platform.

The dashboard enables authorized users to:

- Manage fixtures and match schedules
- Track live match scores in real time
- Update match results
- Coordinate medical support resources
- Monitor event statistics through dashboard analytics

The application uses Firebase Authentication for secure login, Cloud Firestore for real-time synchronization, and role-based access control to ensure secure operations.

---

## ✨ Features

### Authentication & Security
- Firebase Authentication
- UID-based user management
- Role-based access control
- Firestore Security Rules

### Fixture Management
- Create fixtures
- Edit fixtures
- Delete fixtures
- Search fixtures
- Filter fixtures by status and sport

### Match Tracking
- Upcoming matches
- Live matches
- Completed matches
- Real-time score updates
- Match result management

### Medical Support
- Add medical support units
- Update medical support details
- Delete medical support entries
- Sport-wise medical support tracking

### Dashboard Analytics
- Total fixtures
- Live matches count
- Upcoming matches count
- Completed matches count
- Sports overview
- Venue overview
- Medical support statistics

---

## 👥 User Roles

| Role | Permissions |
|--------|-------------|
| Viewer | View dashboard, fixtures, scores, and medical support information |
| Coordinator | Manage fixtures and medical support data |
| Mentor | Manage fixtures and medical support data |
| Core | Full administrative access |

---

## 🛠️ Tech Stack

- React
- Firebase Authentication
- Cloud Firestore
- Firestore Security Rules
- JavaScript (ES6+)
- CSS

---

## 📂 Firestore Data Structure

### Users Collection

```txt
users/{uid}
  email: string
  role: string
```

Example:

```json
{
  "email": "admin@example.com",
  "role": "core"
}
```

### Fixtures Collection

```txt
fixtures/{fixtureId}
  sport: string
  teamA: string
  teamB: string
  venue: string
  date: string
  status: string
  scoreA: number
  scoreB: number
  winner: string
```

### Medical Support Collection

```txt
medical_support/{documentId}
  sport: string
  doctor: string
  contact: string
  location: string
```

---

## 🔐 Access Control

Role-based access is enforced using Firestore Security Rules.

- Viewers have read-only access.
- Coordinators, Mentors, and Core members can perform write operations.
- Unauthorized users cannot modify event data.

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/<your-username>/vriddhi-dashboard.git
cd vriddhi-dashboard
```

### Install Dependencies

```bash
npm install
```

### Configure Firebase

Create a Firebase project and add your Firebase configuration inside:

```txt
src/firebase.js
```

Example:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### Run Locally

```bash
npm start
```

Application runs at:

```txt
http://localhost:3000
```

---

## 🌐 Deployment

This project can be deployed using:

- Vercel
- Firebase Hosting
- Netlify

### Build Production Version

```bash
npm run build
```

---

## 📈 Future Enhancements

- Match notifications
- Team management
- Tournament brackets
- Volunteer management
- Attendance tracking
- Export reports to PDF/Excel
- Mobile responsive enhancements


## 📄 License

This project is intended for educational and event management purposes.

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
