# Architecture Plan: Dentee Real-Time Mobile App

## Overview
We are converting the existing "Dentee" web application into a **Real-Time React Native Mobile Application** backed by a **Node.js/Express** server and **MongoDB**.

## System Architecture

### 1. Backend (Server-Side)
*   **Runtime:** Node.js
*   **Framework:** Express.js
*   **Database:** MongoDB (using Mongoose ODM)
*   **Real-Time Engine:** Socket.io (for instant updates on appointments, chat, or notifications)
*   **Authentication:** JWT (JSON Web Tokens)
*   **API Structure:** RESTful API

#### Key Modules:
*   **Auth Service:** Login, Register, Token Management.
*   **Patient Service:** CRUD operations for patients.
*   **Appointment Service:** Scheduling, Status updates (Real-time).
*   **Finance Service:** Income/Expense tracking.
*   **Staff Service:** Employee management.

### 2. Frontend (Mobile Client)
*   **Framework:** React Native (via Expo for rapid development and stability).
*   **Language:** TypeScript.
*   **State Management:**
    *   **Server State:** TanStack Query (React Query) - *Crucial for caching and syncing with backend.*
    *   **UI State:** React Context or Zustand.
*   **Navigation:** React Navigation (Stack & Bottom Tabs).
*   **Styling:** NativeWind (Tailwind CSS for React Native) - *Ensures rich aesthetics.*
*   **Real-Time Client:** `socket.io-client`.
*   **HTTP Client:** Axios.

### 3. Data Flow
1.  **User Action:** User books an appointment on Mobile App.
2.  **API Call:** App sends POST request to `/api/appointments`.
3.  **Server Processing:** Server validates, saves to MongoDB.
4.  **Real-Time Broadcast:** Server emits `appointment_created` event via Socket.io.
5.  **Client Update:** All connected clients (e.g., Admin dashboard, other staff) receive the event and auto-refresh their views without pulling to refresh.

---

## Directory Structure (Monorepo-style)

```text
/dentee-root
├── _reference/          # (The current web app files - moved here for reference)
├── backend/             # Node.js Server
│   ├── src/
│   │   ├── config/      # DB connection, env vars
│   │   ├── controllers/ # Logic
│   │   ├── models/      # Mongoose Schemas
│   │   ├── routes/      # API Endpoints
│   │   ├── middleware/  # Auth, Validation
│   │   └── index.ts     # Entry point
│   ├── package.json
│   └── tsconfig.json
│
└── mobile/              # React Native App
    ├── src/
    │   ├── components/  # Reusable UI
    │   ├── screens/     # Page views
    │   ├── navigation/  # Nav setup
    │   ├── services/    # API & Socket calls
    │   ├── types/       # TS Interfaces
    │   └── utils/
    ├── app.json
    └── package.json
```

## Database Schema (MongoDB)

Based on existing `types.ts`:

1.  **Users (Auth):** `email`, `passwordHash`, `role`, `name`.
2.  **Patients:** `firstName`, `lastName`, `contact`, `history`, `balance`.
3.  **Appointments:** `patientId`, `doctorId`, `date`, `status`, `type`.
4.  **Transactions:** `amount`, `type`, `category`, `date`, `status`.
5.  **Employees:** `name`, `role`, `salary`, `status`.

---

## Technical Stack Decisions
*   **Why MongoDB?** Flexible schema fits the varied data (patients, appointments) well and scales easily.
*   **Why Socket.io?** Easiest implementation for robust real-time bi-directional communication.
*   **Why Expo?** Simplifies native build complexity, allows us to focus on "Rich Aesthetics" and logic.
