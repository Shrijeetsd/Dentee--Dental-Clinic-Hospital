# Dentee - Architecture & Project Plan

## 1. System Architecture

### High-Level Overview
Dentee follows a **Modern Single Page Application (SPA)** architecture interacting with a RESTful API. It is designed to be multi-tenant (SaaS), allowing multiple clinics to use the same infrastructure while keeping data isolated.

### Tech Stack

**Frontend (Current)**
*   **Framework:** React 19 + Vite
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS + clsx + tailwind-merge
*   **State Management:**
    *   *Server State:* TanStack Query (React Query)
    *   *Client State:* React Context (Theme/Sidebar)
*   **Routing:** React Router v7
*   **Forms:** React Hook Form + Zod (Schema Validation)
*   **Visualization:** Recharts
*   **Icons:** Lucide React

**Backend (Current Node.js/Express)**
*   **Runtime:** Node.js
*   **Framework:** Express.js
*   **Database:** MongoDB (Mongoose ODM)
*   **Real-time:** Socket.io
*   **Auth:** JWT (JSON Web Tokens)

## 2. Folder Structure (Feature-Based)

Moving towards a scalable Feature-Based Architecture:

```
src/
├── assets/                # Static images, fonts
├── components/            # Shared UI components
│   ├── ui/                # Atomic UI (Button, Input, Card)
│   ├── layout/            # Sidebar, Navbar, PageShell
│   └── shared/            # Loaders, ErrorBoundaries
├── features/              # DOMAIN MODULES (The core logic)
│   ├── auth/              # Login, Register
│   ├── dashboard/         # KPI Cards, Charts
│   ├── patients/          # PatientList, PatientDetail, AddPatientModal
│   ├── appointments/      # Calendar, Scheduler, PendingRequests
│   ├── accounts/          # Billing, Invoicing, Expenses
│   ├── reports/           # Financial, Clinical, Operational reports
│   └── admin/             # User management, Clinic settings
├── hooks/                 # Global hooks (useTheme, useDebounce)
├── lib/                   # Utility functions (cn, date formatters)
├── services/              # API definitions (Axios instances)
├── types/                 # Global TypeScript interfaces
└── App.tsx                # Route definitions
```

## 3. Database Schema Strategy (MongoDB)

**Core Collections:**

*   **Users:** `_id`, `email`, `passwordHash`, `role` (admin/doctor/staff), `clinicId`
*   **Patients:** `_id`, `firstName`, `lastName`, `email`, `phone`, `dob`, `medicalHistory` (Array), `clinicId`
*   **Appointments:** `_id`, `patientId`, `doctorId`, `date`, `time`, `status`, `type`, `clinicId`
*   **Treatments:** `_id`, `name`, `cost`, `code`, `clinicId`
*   **Transactions:** `_id`, `type` (credit/debit), `amount`, `category`, `date`, `clinicId`

## 4. Detailed Project Roadmap

### Phase 1: Foundation & UI System (Current Status)
*   [x] Design System: Apple-style Glassmorphism, Tailwind config.
*   [x] Navigation: Animated Sidebar, Topbar, Responsive Layout.
*   [x] Core UI Lib: Buttons, Cards, Modals, Inputs.
*   [x] Basic Views: Dashboard, Patient List, Appointment Calendar, Accounts.
*   [x] Backend Setup: Node.js/Express server with MongoDB connection.

### Phase 2: Deep Dive - Clinical Operations (Next Steps)
*   **Interactive Dental Chart:** Visual representation of teeth for marking cavities/treatments.
*   **Advanced Scheduling:** Drag-and-drop appointment moving, Resource view.
*   **Patient Profile Expansion:** Medical History forms, File Uploads (X-Rays).

### Phase 3: Financial Engine
*   **Invoicing:** Generate printable PDF invoices.
*   **Insurance Management:** Track providers and claims.
*   **Inventory Management:** Track stock of consumables.

### Phase 4: Communication & Automation
*   **Automated Reminders:** WhatsApp/SMS integration.
*   **Patient Portal:** Simplified view for online booking.

### Phase 5: Administrator & Security
*   **RBAC:** Role-Based Access Control.
*   **Audit Logs:** Track record modifications.
*   **Data Backup:** Automated export features.

## 5. UX/UI Design Guidelines (The "Apple" Standard)

*   **Glassmorphism:** Use `bg-white/60` or `bg-black/60` with `backdrop-blur-xl` for floating panels.
*   **Animation Physics:** Smooth transitions, spring physics for modals.
*   **Visual Hierarchy:** Background -> Content Cards -> Interactive Elements.
*   **Typography:** Bold headers, tight tracking, medium weight body.
