import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    lastVisit: { type: Date },
    status: { type: String, enum: ['active', 'archived'], default: 'active' },
    balance: { type: Number, default: 0 },
    avatarColor: { type: String }
}, {
    timestamps: true
});

export const Patient = mongoose.model('Patient', patientSchema);
