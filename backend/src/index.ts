import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';

// Load env vars
dotenv.config();

// Connect to Database
connectDB();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Socket.io Setup
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all origins for mobile app
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

// Make io accessible in routes
app.set('io', io);

// Basic Route
app.get('/', (req, res) => {
    res.send('Dentee API is running...');
});

import patientRoutes from './routes/patientRoutes';
import appointmentRoutes from './routes/appointmentRoutes';
import accountRoutes from './routes/accountRoutes';
import employeeRoutes from './routes/employeeRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import authRoutes from './routes/authRoutes';

// Routes
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/accounts', accountRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/auth', authRoutes);

import { User } from './models/User';

// ...

const PORT = process.env.PORT || 5000;

const seedUser = async () => {
    try {
        const userCount = await User.countDocuments();
        if (userCount === 0) {
            await User.create({
                name: 'Demo Admin',
                email: 'demo@dentee.com',
                password: 'password',
                role: 'admin'
            });
            console.log('Default user created: demo@dentee.com / password');
        }
    } catch (error) {
        console.error('Seeding error:', error);
    }
};

server.listen(PORT, async () => {
    await seedUser();
    console.log(`Server running on port ${PORT}`);
});
