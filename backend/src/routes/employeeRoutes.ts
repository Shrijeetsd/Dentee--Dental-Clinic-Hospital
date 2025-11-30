import express from 'express';
import { getEmployees, createEmployee } from '../controllers/employeeController';

const router = express.Router();

router.route('/').get(getEmployees).post(createEmployee);

export default router;
