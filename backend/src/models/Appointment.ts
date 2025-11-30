import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    patientName: { type: String, required: true }, // Denormalized for easier display
    doctorName: { type: String, required: true },
    date: { type: Date, required: true },
    type: { type: String, enum: ['Checkup', 'Cleaning', 'Surgery', 'Root Canal'], required: true },
    status: { type: String, enum: ['scheduled', 'completed', 'cancelled', 'in-progress', 'pending'], default: 'scheduled' },
    time: { type: String, required: true }
}, {
    timestamps: true
});

export const Appointment = mongoose.model('Appointment', appointmentSchema);
