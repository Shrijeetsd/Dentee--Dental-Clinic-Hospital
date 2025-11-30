
import { CreditCard, ArrowUpRight, ArrowDownLeft, Receipt, Plus, Download } from 'lucide-react';
import { Card, Button } from '../components/ui/UIComponents';
import { useQuery } from '@tanstack/react-query';
import { getAccounts } from '../services/api';
import type { AccountRecord } from '../types';
import { motion } from 'framer-motion';

export default function Accounts() {
    const { data: accounts } = useQuery({
        queryKey: ['accounts'],
        queryFn: getAccounts
    });

    const displayAccounts = accounts || [];

    const totalIncome = displayAccounts
        .filter((a: AccountRecord) => a.type === 'payment' || a.type === 'deposit')
        .reduce((sum: number, a: AccountRecord) => sum + a.amount, 0);

    const totalExpenses = displayAccounts
        .filter((a: AccountRecord) => a.type === 'bill' || a.type === 'withdrawal')
        .reduce((sum: number, a: AccountRecord) => sum + a.amount, 0);

    const totalBalance = totalIncome - totalExpenses;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
    };

    return (
        <motion.div
            className="space-y-8 pb-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header & Actions */}
            <motion.div variants={itemVariants} className="flex flex-col lg:flex-row justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Accounts</h1>
                    <p className="text-slate-500 font-medium mt-1">Financial overview and transactions</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <Button className="bg-emerald-500 hover:bg-emerald-600 text-white border-none shadow-lg shadow-emerald-500/20" icon={Plus}>Receive Payment</Button>
                    <Button variant="secondary" icon={Receipt}>Generate Bill</Button>
                    <Button variant="secondary" icon={Download}>Export</Button>
                </div>
            </motion.div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Balance - Premium Card Look */}
                <motion.div variants={itemVariants} className="md:col-span-1 relative overflow-hidden rounded-[28px] p-8 bg-gradient-to-br from-slate-800 to-black text-white shadow-2xl shadow-slate-900/20 group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-white/10 transition-colors duration-500" />
                    <div className="relative z-10 flex flex-col h-full justify-between min-h-[160px]">
                        <div className="flex justify-between items-start">
                            <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                                <CreditCard className="text-white" size={24} />
                            </div>
                            <span className="text-xs font-bold bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/20">+12.5%</span>
                        </div>
                        <div>
                            <p className="text-slate-400 font-medium text-sm uppercase tracking-wider mb-1">Total Balance</p>
                            <h2 className="text-4xl font-bold tracking-tight">${totalBalance.toLocaleString()}</h2>
                        </div>
                    </div>
                </motion.div>

                {/* Income & Expense */}
                <motion.div variants={itemVariants}>
                    <Card className="p-6 flex flex-col justify-center h-full">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600">
                                <ArrowUpRight size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500 font-bold uppercase">Income</p>
                                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">${totalIncome.toLocaleString()}</h3>
                            </div>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                            <div className="bg-emerald-500 h-full" style={{ width: `${totalIncome > 0 ? (totalIncome / (totalIncome + totalExpenses)) * 100 : 0}%` }} />
                        </div>
                    </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <Card className="p-6 flex flex-col justify-center h-full">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 rounded-2xl bg-red-50 text-red-600">
                                <ArrowDownLeft size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500 font-bold uppercase">Expenses</p>
                                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">${totalExpenses.toLocaleString()}</h3>
                            </div>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                            <div className="bg-red-500 h-full" style={{ width: `${totalExpenses > 0 ? (totalExpenses / (totalIncome + totalExpenses)) * 100 : 0}%` }} />
                        </div>
                    </Card>
                </motion.div>
            </div>

            {/* Transaction List */}
            <motion.div variants={itemVariants}>
                <Card className="p-0 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 dark:border-white/5">
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white">Recent Transactions</h3>
                    </div>
                    <div className="divide-y divide-slate-50 dark:divide-white/5">
                        {displayAccounts.map((acc: AccountRecord) => (
                            <div key={acc.id} className="p-5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${acc.type === 'payment' || acc.type === 'deposit'
                                        ? 'bg-emerald-50 text-emerald-600'
                                        : 'bg-slate-100 text-slate-600'
                                        }`}>
                                        {acc.type === 'payment' || acc.type === 'deposit' ? <ArrowUpRight size={18} /> : <ArrowDownLeft size={18} />}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 dark:text-white text-sm">{acc.title}</h4>
                                        <p className="text-xs text-slate-400 font-medium mt-0.5">{acc.category} • {acc.date}</p>
                                    </div>
                                </div>
                                <span className={`font-bold text-sm ${acc.type === 'payment' || acc.type === 'deposit' ? 'text-emerald-600' : 'text-slate-900 dark:text-white'
                                    }`}>
                                    {acc.type === 'payment' || acc.type === 'deposit' ? '+' : '-'}${acc.amount}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>
            </motion.div>
        </motion.div>
    );
}
