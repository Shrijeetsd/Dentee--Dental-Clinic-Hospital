import express from 'express';
import { getAccounts, createAccount } from '../controllers/accountController';

const router = express.Router();

router.route('/').get(getAccounts).post(createAccount);

export default router;
