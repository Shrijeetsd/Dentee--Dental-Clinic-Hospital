import jwt from 'jsonwebtoken';
import { Response } from 'express';

const generateToken = (res: Response, userId: string) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET || 'secret123', {
        expiresIn: '30d'
    });

    return token;
};

export default generateToken;
