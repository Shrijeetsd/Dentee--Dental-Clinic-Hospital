import { Request, Response } from 'express';
import { Patient } from '../models/Patient';

export const getPatients = async (req: Request, res: Response) => {
    try {
        const patients = await Patient.find({});
        res.json(patients);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const createPatient = async (req: Request, res: Response) => {
    try {
        const patient = new Patient(req.body);
        const createdPatient = await patient.save();
        res.status(201).json(createdPatient);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const getPatientById = async (req: Request, res: Response) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (patient) {
            res.json(patient);
        } else {
            res.status(404).json({ message: 'Patient not found' });
        }
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
