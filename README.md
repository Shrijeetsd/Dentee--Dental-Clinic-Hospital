# Dentee - Dental Clinic Management System

A comprehensive web-based dental clinic management system built with modern web technologies. Dentee streamlines operations for dental clinics by providing tools for appointment scheduling, patient management, employee oversight, and financial reporting.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Models](#database-models)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Core Functionality
- **Patient Management**: Comprehensive patient profiles with medical history
- **Appointment Scheduling**: Easy-to-use calendar system for booking and managing appointments
- **Employee Management**: Track staff members and their schedules
- **Account Management**: User account administration and access control
- **Dashboard**: Real-time analytics and clinic overview
- **Reports**: Generate financial and operational reports
- **Authentication**: Secure login system with JWT tokens

### User Roles
- **Admin**: Full system access, user management, reporting
- **Receptionist**: Patient management, appointment scheduling
- **Dentist**: Patient records, treatment planning, notes
- **Staff**: View schedules and patient information

## 🛠 Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with PostCSS
- **State Management**: Context API / Custom hooks
- **Real-time Communication**: Socket.io
- **UI Components**: Custom components library
- **Linting**: ESLint

### Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript
- **Database**: MongoDB (via Mongoose)
- **Authentication**: JWT (JSON Web Tokens)
- **Real-time Features**: Socket.io
- **API Style**: RESTful

## 📁 Project Structure

```
Dentee-Clinic-Management/
├── backend/
│   ├── src/
│   │   ├── index.ts              # Server entry point
│   │   ├── config/
│   │   │   └── db.ts             # Database configuration
│   │   ├── controllers/          # Request handlers
│   │   │   ├── accountController.ts
│   │   │   ├── appointmentController.ts
│   │   │   ├── authController.ts
│   │   │   ├── dashboardController.ts
│   │   │   ├── employeeController.ts
│   │   │   └── patientController.ts
│   │   ├── middleware/           # Custom middleware
│   │   ├── models/               # Database schemas
│   │   │   ├── Account.ts
│   │   │   ├── Appointment.ts
│   │   │   ├── Employee.ts
│   │   │   ├── Patient.ts
│   │   │   └── User.ts
│   │   ├── routes/               # API routes
│   │   │   ├── accountRoutes.ts
│   │   │   ├── appointmentRoutes.ts
│   │   │   ├── authRoutes.ts
│   │   │   ├── dashboardRoutes.ts
│   │   │   ├── employeeRoutes.ts
│   │   │   └── patientRoutes.ts
│   │   └── utils/
│   │       └── generateToken.ts  # JWT token generation
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── main.tsx              # React entry point
│   │   ├── App.tsx               # Root component
│   │   ├── index.css             # Global styles
│   │   ├── components/           # Reusable components
│   │   │   ├── Layout.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── ui/
│   │   │       ├── Calendar.tsx
│   │   │       ├── theme-toggle.tsx
│   │   │       └── UIComponents.tsx
│   │   ├── pages/                # Page components
│   │   │   ├── Accounts.tsx
│   │   │   ├── Admin.tsx
│   │   │   ├── Appointments.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Patients.tsx
│   │   │   └── Reports.tsx
│   │   ├── services/             # API and external services
│   │   │   ├── api.ts            # API client
│   │   │   └── socket.ts         # Socket.io client
│   │   ├── lib/
│   │   │   └── utils.ts          # Utility functions
│   │   ├── types/
│   │   │   └── index.ts          # TypeScript type definitions
│   │   └── public/               # Static assets
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   ├── eslint.config.js
│   └── postcss.config.js
│
└── Documentation/
    ├── ARCHITECTURE.md           # System architecture
    ├── ARCHITECTURE_PLAN.md      # Architecture planning
    └── TODO.md                   # Development tasks
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager
- MongoDB instance (local or cloud)
- Git

### Clone the Repository
```bash
git clone https://github.com/Shrijeetsd/Dentee---Dental-Clinic-Management-.git
cd Dentee---Dental-Clinic-Management-
```

## 📦 Installation

### Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create .env file with the following variables
# DATABASE_URL=your_mongodb_connection_string
# JWT_SECRET=your_jwt_secret
# PORT=5000

# Build TypeScript
npm run build

# Start the server
npm start
```

### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Create .env file with the following variables
# VITE_API_URL=http://localhost:5000/api
# VITE_SOCKET_URL=http://localhost:5000

# Build for production
npm run build

# Preview production build
npm run preview
```

## ▶️ Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

### Production Build

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh JWT token

### Patient Endpoints
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create new patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Appointment Endpoints
- `GET /api/appointments` - Get all appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Cancel appointment

### Employee Endpoints
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Add employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Remove employee

### Account Endpoints
- `GET /api/accounts` - Get all accounts
- `POST /api/accounts` - Create account
- `PUT /api/accounts/:id` - Update account

### Dashboard Endpoints
- `GET /api/dashboard/analytics` - Get dashboard analytics
- `GET /api/dashboard/statistics` - Get clinic statistics

## 💾 Database Models

### User Model
```typescript
- _id: ObjectId
- email: string (unique)
- password: string (hashed)
- role: string (admin, receptionist, dentist, staff)
- isActive: boolean
- createdAt: Date
```

### Patient Model
```typescript
- _id: ObjectId
- firstName: string
- lastName: string
- email: string
- phone: string
- dateOfBirth: Date
- address: string
- medicalHistory: string[]
- appointments: ObjectId[] (references)
- createdAt: Date
```

### Appointment Model
```typescript
- _id: ObjectId
- patientId: ObjectId
- employeeId: ObjectId
- dateTime: Date
- duration: number (in minutes)
- status: string (scheduled, completed, cancelled)
- notes: string
- createdAt: Date
```

### Employee Model
```typescript
- _id: ObjectId
- firstName: string
- lastName: string
- email: string
- phone: string
- position: string (dentist, hygienist, receptionist, etc.)
- schedule: object
- userId: ObjectId (reference)
- createdAt: Date
```

## 🔐 Authentication & Security

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control (RBAC)
- Secure HTTP headers
- CORS configuration for API security

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Development Notes

- Follow TypeScript best practices
- Maintain consistent code style
- Write meaningful commit messages
- Update documentation when adding features
- Test API endpoints before submitting

## 🐛 Known Issues

- Check the TODO.md file for current development tasks

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Author

**Shrijeet Singh**
- GitHub: [@Shrijeetsd](https://github.com/Shrijeetsd)

## 📞 Support

For issues, questions, or suggestions, please open an issue in the GitHub repository.

---

**Last Updated:** November 2025
**Version:** 1.0.0
