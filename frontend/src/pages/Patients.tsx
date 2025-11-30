import { useState } from 'react';
import { Plus, Search, MoreHorizontal, Phone, Mail, Calendar, DollarSign } from 'lucide-react';
import { Button, Input, Modal } from '../components/ui/UIComponents';
import { useQuery } from '@tanstack/react-query';
import { getPatients } from '../services/api';
import { motion } from 'framer-motion';

import type { Patient } from '../types';

export default function Patients() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { data: patients } = useQuery({
        queryKey: ['patients'],
        queryFn: getPatients
    });

    const displayPatients = patients || [];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.05 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            className="space-y-8 pb-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Patients</h1>
                    <p className="text-slate-500 font-medium mt-1">Manage patient records and history</p>
                </div>
                <Button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 h-12 px-6 rounded-full"
                    icon={Plus}
                >
                    Add New Patient
                </Button>
            </motion.div>

            {/* Search Bar */}
            <motion.div variants={itemVariants} className="relative max-w-md">
                <Input
                    placeholder="Search by name, email or phone..."
                    icon={Search}
                    className="bg-white dark:bg-[#1c1c1e] border-none shadow-sm h-14 pl-12 rounded-2xl"
                />
            </motion.div>

            {/* Patient List */}
            <motion.div variants={containerVariants} className="space-y-4">
                {displayPatients.map((patient: Patient) => (
                    <motion.div
                        key={patient.id}
                        variants={itemVariants}
                        className="group relative bg-white dark:bg-[#1c1c1e] rounded-[24px] p-5 shadow-sm border border-transparent hover:border-blue-100 dark:hover:border-blue-900/30 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                    >
                        <div className="flex flex-col md:flex-row items-center gap-6">
                            {/* Avatar */}
                            <div className={`w-16 h-16 rounded-[20px] ${patient.avatarColor || 'bg-blue-500'} flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-blue-500/20`}>
                                {patient.firstName[0]}{patient.lastName[0]}
                            </div>

                            {/* Info Grid */}
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-6 w-full text-center md:text-left">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">{patient.firstName} {patient.lastName}</h3>
                                    <p className="text-sm text-slate-400 font-medium mt-1">ID: #{patient.id?.substring(0, 6) || '---'}</p>
                                </div>

                                <div className="flex flex-col justify-center">
                                    <div className="flex items-center gap-2 text-sm text-slate-500 font-medium justify-center md:justify-start">
                                        <Mail size={14} /> {patient.email}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-slate-500 font-medium mt-1 justify-center md:justify-start">
                                        <Phone size={14} /> {patient.phone}
                                    </div>
                                </div>

                                <div className="flex flex-col justify-center">
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Last Visit</p>
                                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 mt-1 justify-center md:justify-start">
                                        <Calendar size={14} /> {patient.lastVisit || 'No visits yet'}
                                    </div>
                                </div>

                                <div className="flex flex-col justify-center items-center md:items-end">
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Balance</p>
                                    <div className={`flex items-center gap-1 text-lg font-bold mt-1 ${patient.balance > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                                        <DollarSign size={16} strokeWidth={3} /> {patient.balance}
                                    </div>
                                </div>
                            </div>

                            {/* Action */}
                            <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors">
                                <MoreHorizontal size={20} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Add Patient Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Patient">
                <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="First Name" placeholder="John" />
                        <Input label="Last Name" placeholder="Doe" />
                    </div>
                    <Input label="Email" placeholder="john@example.com" type="email" icon={Mail} />
                    <Input label="Phone" placeholder="+1 (555) 000-0000" type="tel" icon={Phone} />
                    <div className="pt-4">
                        <Button className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20">
                            Create Patient Record
                        </Button>
                    </div>
                </form>
            </Modal>
        </motion.div>
    );
}
