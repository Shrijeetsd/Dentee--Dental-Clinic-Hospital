export interface Role {
    id: string;
    name: string;
    defaultSalary: number;
}

export interface Employee {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    roleId: string;
    roleName?: string; // Hydrated
    monthlySalary: number;
    joinDate: string;
    status: 'active' | 'inactive';
}

export interface Patient {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    lastVisit: string;
    status: 'active' | 'archived';
    balance: number;
    avatarColor?: string;
}

export interface Appointment {
    id: string;
    patientId: string;
    patientName: string;
    doctorName: string;
    date: string; // ISO String
    type: 'Checkup' | 'Cleaning' | 'Surgery' | 'Root Canal';
    status: 'scheduled' | 'completed' | 'cancelled' | 'in-progress' | 'pending';
    time: string;
}

export type TransactionType = 'payment' | 'bill' | 'deposit' | 'withdrawal';

export interface AccountRecord {
    id: string;
    title: string;
    category: string; // e.g., 'Treatment Fee', 'Utility', 'Bank Deposit'
    amount: number;
    type: TransactionType;
    date: string;
    method?: 'cash' | 'card' | 'bank_transfer';
    status: 'cleared' | 'pending';
}

export type AttendanceStatus = 'present' | 'absent' | 'half-day' | 'holiday' | 'leave';

export interface AttendanceRecord {
    date: string; // YYYY-MM-DD
    status: AttendanceStatus;
}

export interface PayrollRecord {
    id: string;
    employeeId: string;
    employeeName: string;
    month: string;
    totalWorkingDays: number;
    presentDays: number;
    baseSalary: number;
    finalSalary: number;
    status: 'paid' | 'pending' | 'processing';
}

export interface ClinicSettings {
    name: string;
    address: string;
    contactEmail: string;
    currency: string;
}
