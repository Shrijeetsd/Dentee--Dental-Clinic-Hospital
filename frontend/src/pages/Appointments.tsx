import { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Check, X } from 'lucide-react';
import { Card, Button } from '../components/ui/UIComponents';
import { useQuery } from '@tanstack/react-query';
import { getAppointments } from '../services/api';
import type { Appointment } from '../types';
import { Calendar } from '../components/ui/Calendar';
import { motion, AnimatePresence } from 'framer-motion';

export default function Appointments() {
    const [view, setView] = useState<'calendar' | 'pending'>('calendar');
    const { data: appointments } = useQuery({
        queryKey: ['appointments'],
        queryFn: getAppointments
    });

    const displayAppointments = appointments || [];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.05 }
        },
        exit: { opacity: 0 }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-8 pb-10">
            {/* Header & Toggle */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Appointments</h1>
                    <p className="text-slate-500 font-medium mt-1">Manage schedule and requests</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white dark:bg-[#1c1c1e] p-1.5 rounded-full shadow-sm border border-slate-100 dark:border-white/5 flex"
                >
                    <button
                        onClick={() => setView('calendar')}
                        className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${view === 'calendar'
                            ? 'bg-slate-900 text-white shadow-lg'
                            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                            }`}
                    >
                        View Calendar
                    </button>
                    <button
                        onClick={() => setView('pending')}
                        className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${view === 'pending'
                            ? 'bg-slate-900 text-white shadow-lg'
                            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                            }`}
                    >
                        Pending Requests
                    </button>
                </motion.div>
            </div>

            <AnimatePresence mode="wait">
                {view === 'calendar' ? (
                    <motion.div
                        key="calendar-view"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                    >
                        {/* List View */}
                        <div className="lg:col-span-2 space-y-4">
                            {displayAppointments.length > 0 ? (
                                displayAppointments.map((apt: Appointment) => (
                                    <motion.div key={apt.id} variants={itemVariants} className="flex gap-4 group">
                                        <div className="w-20 flex flex-col items-center pt-2">
                                            <span className="text-sm font-bold text-slate-500">{apt.time}</span>
                                            <div className="h-full w-0.5 bg-slate-100 dark:bg-white/5 mt-2 group-last:hidden" />
                                        </div>
                                        <Card className="flex-1 p-5 hover:border-blue-200 transition-colors cursor-pointer">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">{apt.patientName}</h3>
                                                    <p className="text-slate-500 font-medium text-sm mt-1">{apt.type} • {apt.doctorName}</p>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${apt.status === 'in-progress' ? 'bg-amber-100 text-amber-700' :
                                                    apt.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                                                        'bg-slate-100 text-slate-600'
                                                    }`}>
                                                    {apt.status}
                                                </span>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))
                            ) : (
                                <motion.div variants={itemVariants} className="text-center py-10 text-slate-400">No appointments found</motion.div>
                            )}
                        </div>

                        {/* Calendar Widget */}
                        <motion.div variants={itemVariants} className="lg:col-span-1">
                            <Card className="p-6 h-full min-h-[400px] bg-white dark:bg-[#1c1c1e]">
                                <h3 className="text-lg font-bold mb-4">Calendar</h3>
                                <Calendar className="mb-6" />
                                <div className="mt-6 space-y-3">
                                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Upcoming</h4>
                                    <div className="text-sm text-slate-500 italic">No upcoming events</div>
                                </div>
                            </Card>
                        </motion.div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="pending-view"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {/* Pending Cards */}
                        {displayAppointments.filter((apt: Appointment) => apt.status === 'pending').length > 0 ? (
                            displayAppointments.filter((apt: Appointment) => apt.status === 'pending').map((apt: Appointment) => (
                                <motion.div key={apt.id} variants={itemVariants}>
                                    <Card className="p-6 flex flex-col gap-4">
                                        <div className="flex justify-between items-start">
                                            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                                                <Clock size={24} />
                                            </div>
                                            <span className="px-2 py-1 rounded-md bg-orange-50 text-orange-700 text-[10px] font-bold uppercase">Pending</span>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-800 dark:text-white">{apt.patientName}</h3>
                                            <p className="text-sm text-slate-500 mt-1">{apt.type}</p>
                                            <div className="flex items-center gap-2 mt-3 text-sm font-medium text-slate-700">
                                                <CalendarIcon size={14} /> {new Date(apt.date).toLocaleDateString()}
                                                <span className="w-1 h-1 bg-slate-300 rounded-full" />
                                                {apt.time}
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-3 mt-2">
                                            <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50" icon={X}>Decline</Button>
                                            <Button className="bg-slate-900 text-white hover:bg-slate-800" icon={Check}>Confirm</Button>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))
                        ) : (
                            <motion.div variants={itemVariants} className="col-span-full text-center py-10 text-slate-400">No pending requests</motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
