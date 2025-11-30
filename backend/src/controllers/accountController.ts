import { Request, Response } from 'express';
import { Account } from '../models/Account';

export const getAccounts = async (req: Request, res: Response) => {
    try {
        const accounts = await Account.find({}).sort({ date: -1 });
        res.json(accounts);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const createAccount = async (req: Request, res: Response) => {
    try {
        const account = new Account(req.body);
        const createdAccount = await account.save();
        res.status(201).json(createdAccount);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};
