import { Request, Response } from 'express';
import { Patient } from '../models/Patient';
import { Appointment } from '../models/Appointment';
import { Account } from '../models/Account';

export const getDashboardStats = async (req: Request, res: Response) => {
    try {
        // 1. KPI Counts
        const totalPatients = await Patient.countDocuments();
        const totalAppointments = await Appointment.countDocuments();

        // Calculate Total Revenue (Income)
        const accounts = await Account.find({ type: { $in: ['payment', 'deposit'] } });
        const totalRevenue = accounts.reduce((acc, curr) => acc + curr.amount, 0);

        // 2. Revenue Data (Last 7 Days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
        sevenDaysAgo.setHours(0, 0, 0, 0);

        const revenueAgg = await Account.aggregate([
            {
                $match: {
                    type: { $in: ['payment', 'deposit'] },
                    date: { $gte: sevenDaysAgo }
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
                    value: { $sum: "$amount" }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        // Map to ensure all 7 days are present
        const revenueData = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date();
            d.setDate(d.getDate() - (6 - i));
            const dateStr = d.toISOString().split('T')[0];
            const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });

            const found = revenueAgg.find(r => r._id === dateStr);
            revenueData.push({
                name: dayName,
                value: found ? found.value : 0
            });
        }

        // 3. Treatment Data (Appointment Types)
        const treatmentAgg = await Appointment.aggregate([
            {
                $group: {
                    _id: "$type",
                    value: { $count: {} }
                }
            }
        ]);

        const treatmentData = treatmentAgg.map(t => ({
            name: t._id || 'Other',
            value: t.value
        }));

        res.json({
            kpi: {
                totalPatients,
                totalAppointments,
                totalRevenue,
                efficiency: 94 // Placeholder for now, or calculate based on completed vs cancelled
            },
            revenueData,
            treatmentData
        });

    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
