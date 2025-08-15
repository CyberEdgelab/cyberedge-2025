CyberEdge Labs

CyberEdge Labs is a comprehensive cybersecurity simulation and training platform designed to educate users on real-world cyber threats in a controlled, interactive environment. This platform is tailored for cybersecurity students, educators, and professionals to simulate and analyze various types of cyberattacks while practicing effective countermeasures.

---

## 🚀 Project Objectives

- Simulate various cyberattacks such as:
  - Ransomware
  - Phishing
  - DDoS (Distributed Denial-of-Service)
  - Malware infections
  - Credential stuffing
- Provide a hands-on training and learning environment.
- Enable real-time alerts and reporting.
- Build from scratch using core programming skills (no prebuilt tools).
- Avoid AI, ML, Blockchain technologies (as per academic guidelines).

---

## 🛠️ Tech Stack

Frontend (WebUI)
Framework: React with TypeScript

Styling: Tailwind CSS

State Management: React Context API

Routing: React Router

Forms: React Hook Form + Zod for validation

Animations: Framer Motion

API Communication: Firebase SDK

Icons: Lucide React

Backend (Firebase)

Authentication: Firebase Auth for role-based login

Database: Firebase Firestore (NoSQL) for real-time data storage

Functions: Firebase Cloud Functions for backend logic

Storage: Firebase Storage for user uploads and challenge files

Hosting: Firebase Hosting for secure deployment

Logging: Firestore + Custom audit logging system


| Component      | Technology     |
|----------------|----------------|
| Frontend       | React.js       |
| Backend        | Python         | 
| Simulations    | Python / C#    |
| Database       | firebase       |
| Deployment     | Localhost      |

---

## 🎯 Key Features

- Interactive dashboard to control and monitor simulations
- Real-time logs and notifications
- Step-by-step training modules
- Built-in exercises for users to respond to simulated threats
- Multi-role support (Admin, Trainer, Trainee)

---

## 🔐 Attack Scenarios

Each attack is coded manually and kept isolated from the host system. The simulated threats include:

- **Ransomware Simulation**: File locking and ransom note display
- **Phishing Simulation**: Fake login portals with credential capture
- **DDoS Simulation**: Resource exhaustion via simulated traffic
- **Malware Injection**: Simulated malicious file execution
- **Packet Sniffing**: Capture and display of test network packets

---

System Architecture

┌────────────────────┐      HTTPS      ┌────────────────────┐      Realtime      ┌────────────────────┐
│                    │ ◄────────────► │                    │ ◄────────────────► │                    │
│ CyberEdge WebUI    │                 │ Firebase Functions │                   │ Firebase Firestore │
│ (React Frontend)   │                 │  (Cloud Backend)   │                   │ (NoSQL Database)   │
│                    │                 │                    │                   │                    │
└────────────────────┘                 └────────────────────┘                   └────────────────────┘

Getting Started
Prerequisites
Node.js (v16 or higher)

Firebase CLI

npm or yarn

Frontend Setup
Clone the repository

bash
Copy
Edit
git clone https://github.com/yourusername/cyberedge-labs.git
cd cyberedge-labs
Install dependencies

bash
Copy
Edit
npm install
# or
yarn install
Start the development server

bash
Copy
Edit
npm run dev
Open your browser at http://localhost:3000

Firebase Backend Setup
Install Firebase CLI

bash
Copy
Edit
npm install -g firebase-tools
Login to Firebase and initialize your project

bash
Copy
Edit
firebase login
firebase init
Deploy functions and hosting

bash
Copy
Edit
firebase deploy --only functions,hosting
Make sure you have a Firebase project created on the Firebase Console

Project Structure
Frontend Structure
bash
Copy
Edit
/public           - Static assets
/src
  /components     - UI elements
  /pages          - Route-based views
  /hooks          - Custom React hooks
  /services       - Firebase functions and data handling
  /contexts       - Global state providers
  /config         - Firebase and app configurations
  /assets         - Icons and media
Firebase Functions Structure
bash
Copy
Edit
/functions
  /src
    /handlers      - Cloud Function logic
    /utils         - Shared utility methods
    index.ts       - Main function export
.firebase/         - Firebase project settings
Security Implementation
Data Protection
All user data is stored securely in Firestore

Sensitive operations handled via Cloud Functions

Firebase Rules restrict access by user role and context

Authentication & Access Control
Email/password login via Firebase Auth

Role-based redirection and access logic

Session tokens managed via Firebase SDK

Audit Logging
Every simulation attempt, login, and challenge submission is logged

Logs stored in Firestore with timestamps and user IDs

Instructors can review logs via the Admin Dashboard

⚠️ Note
Some third-party assets (icons, libraries) are fetched from external repositories.
Please ensure you have an active internet connection for full feature access and run:

bash
Copy
Edit
npm install
…before starting the application.