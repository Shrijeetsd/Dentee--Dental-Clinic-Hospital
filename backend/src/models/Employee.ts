import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    roleId: { type: String, required: true }, // In a real app, this might be a reference to a Role model
    monthlySalary: { type: Number, required: true },
    joinDate: { type: Date, required: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

export const Employee = mongoose.model('Employee', employeeSchema);
