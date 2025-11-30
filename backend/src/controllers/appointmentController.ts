import { Request, Response } from 'express';
import { Appointment } from '../models/Appointment';

export const getAppointments = async (req: Request, res: Response) => {
    try {
        const appointments = await Appointment.find({}).sort({ date: 1 });
        res.json(appointments);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const createAppointment = async (req: Request, res: Response) => {
    try {
        const appointment = new Appointment(req.body);
        const createdAppointment = await appointment.save();

        // Emit real-time event
        const io = req.app.get('io');
        io.emit('appointment_created', createdAppointment);

        res.status(201).json(createdAppointment);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const updateAppointmentStatus = async (req: Request, res: Response) => {
    try {
        const appointment = await Appointment.findById(req.params.id);
        if (appointment) {
            appointment.status = req.body.status || appointment.status;
            const updatedAppointment = await appointment.save();

            // Emit real-time event
            const io = req.app.get('io');
            io.emit('appointment_updated', updatedAppointment);

            res.json(updatedAppointment);
        } else {
            res.status(404).json({ message: 'Appointment not found' });
        }
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
