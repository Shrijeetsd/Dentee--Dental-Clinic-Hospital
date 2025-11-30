import axios from 'axios';
import type { Patient, Appointment } from '../types';

const API_URL = 'http://localhost:5001/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getPatients = async (): Promise<Patient[]> => {
    const response = await api.get('/patients');
    return response.data;
};

export const createPatient = async (patientData: Omit<Patient, 'id'>): Promise<Patient> => {
    const response = await api.post('/patients', patientData);
    return response.data;
};

export const getAppointments = async (): Promise<Appointment[]> => {
    const response = await api.get('/appointments');
    return response.data;
};

export const createAppointment = async (appointmentData: Omit<Appointment, 'id'>): Promise<Appointment> => {
    const response = await api.post('/appointments', appointmentData);
    return response.data;
};

export const updateAppointmentStatus = async (id: string, status: string) => {
    const response = await api.put(`/appointments/${id}/status`, { status });
    return response.data;
};

export const getAccounts = async (): Promise<any[]> => {
    const response = await api.get('/accounts');
    return response.data;
};

export const createAccount = async (accountData: any): Promise<any> => {
    const response = await api.post('/accounts', accountData);
    return response.data;
};

export const getEmployees = async (): Promise<any[]> => {
    const response = await api.get('/employees');
    return response.data;
};

export const createEmployee = async (employeeData: any) => {
    const response = await api.post('/employees', employeeData);
    return response.data;
};

export const getDashboardStats = async () => {
    const response = await api.get('/dashboard/stats');
    return response.data;
};

export const login = async (credentials: any) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
};

export default api;
