import { Request, Response } from 'express';
import { Employee } from '../models/Employee';

export const getEmployees = async (req: Request, res: Response) => {
    try {
        const employees = await Employee.find({});
        res.json(employees);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const createEmployee = async (req: Request, res: Response) => {
    try {
        const employee = new Employee(req.body);
        const createdEmployee = await employee.save();
        res.status(201).json(createdEmployee);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};
