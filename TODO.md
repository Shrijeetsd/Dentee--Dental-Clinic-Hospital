# Implementation To-Do List

## Phase 1: Project Restructuring & Backend Foundation
- [ ] **Cleanup:** Move existing web files to `_reference` folder to clear the workspace.
- [ ] **Init Backend:** Create `backend` directory and initialize Node.js project.
- [ ] **Dependencies:** Install `express`, `mongoose`, `socket.io`, `dotenv`, `cors`, `bcryptjs`, `jsonwebtoken`.
- [ ] **Database Setup:**
    - [ ] Create MongoDB connection helper.
    - [ ] Define Mongoose Models (`User`, `Patient`, `Appointment`, `Transaction`).
- [ ] **API Development:**
    - [ ] **Auth:** Login/Register routes with JWT.
    - [ ] **Patients:** CRUD routes.
    - [ ] **Appointments:** CRUD routes + Socket.io emission on changes.
    - [ ] **Dashboard:** Aggregated stats endpoint.
- [ ] **Real-Time Setup:** Configure Socket.io server to handle connection/disconnection and event broadcasting.

## Phase 2: Mobile App Initialization
- [ ] **Init Mobile:** Create `mobile` directory using Expo (TypeScript).
- [ ] **Dependencies:** Install `nativewind` (Tailwind), `react-navigation`, `axios`, `socket.io-client`, `@tanstack/react-query`.
- [ ] **Configuration:** Setup Tailwind/NativeWind and TypeScript.
- [ ] **Navigation:** Create `RootNavigator` (Auth Stack vs App Stack).

## Phase 3: Core Features (Frontend + Integration)
- [ ] **Authentication:**
    - [ ] Build Login Screen (High aesthetics).
    - [ ] Integrate Login API.
    - [ ] Store JWT securely.
- [ ] **Dashboard:**
    - [ ] Create Dashboard Screen.
    - [ ] Fetch stats from backend.
    - [ ] Listen for real-time updates.
- [ ] **Patient Management:**
    - [ ] Patient List Screen (Infinite scroll/Pagination).
    - [ ] Add Patient Modal/Screen.
    - [ ] Patient Details Screen.
- [ ] **Appointment System:**
    - [ ] Calendar/List View.
    - [ ] "Book Appointment" flow.
    - [ ] **Real-Time:** Update list instantly when an appointment is booked elsewhere.

## Phase 4: Polish & Refinement
- [ ] **UI Polish:** Ensure "Premium" feel (animations, gradients, glassmorphism).
- [ ] **Error Handling:** Proper toast notifications for errors.
- [ ] **Testing:** Verify real-time sync between two simulated clients.
