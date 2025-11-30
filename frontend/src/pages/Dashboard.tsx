import React from 'react';
import { Card } from '../components/ui/UIComponents';
import type { ElementType } from 'react';
import { Users, Calendar, Wallet, TrendingUp, ArrowUpRight, Clock, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { getAppointments, getDashboardStats } from '../services/api';
import type { Appointment } from '../types';
import { motion } from 'framer-motion';

interface KPICardProps {
    title: string;
    value: string;
    icon: ElementType;
    trend: string;
    colorClass: string;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

const KPICard = ({ title, value, icon: Icon, trend, colorClass }: KPICardProps) => (
    <motion.div variants={itemVariants}>
        <Card className="p-6 relative group cursor-default h-full overflow-hidden border-none transition-all duration-500 bg-white dark:bg-[#1c1c1e]">
            <div className="flex flex-col h-full justify-between relative z-10">
                <div className="flex items-start justify-between">
                    <div className={`p-3.5 rounded-[18px] ${colorClass} bg-opacity-30 dark:bg-opacity-10 group-hover:scale-110 transition-transform duration-500`}>
                        <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-').replace('-50', '-600')}`} />
                    </div>
                    <span className="flex items-center text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 rounded-full backdrop-blur-sm">
                        <ArrowUpRight size={10} className="mr-1" /> {trend}
                    </span>
                </div>
                <div className="mt-5">
                    <h3 className="text-[28px] font-bold tracking-tighter text-slate-800 dark:text-white leading-tight">{value}</h3>
                    <p className="text-[13px] font-semibold text-slate-400 dark:text-slate-500 mt-1 uppercase tracking-wide">{title}</p>
                </div>
            </div>
        </Card>
    </motion.div>
);

const AppointmentRow: React.FC<{ app: Appointment }> = ({ app }) => (
    <motion.div variants={itemVariants} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all group">
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex flex-col items-center justify-center text-blue-600 dark:text-blue-300 font-bold shadow-sm">
                <span className="text-[10px] uppercase tracking-wide opacity-70">{new Date(app.date).toLocaleString('default', { month: 'short' })}</span>
                <span className="text-lg leading-none">{new Date(app.date).getDate()}</span>
            </div>
            <div>
                <h4 className="font-bold text-slate-800 dark:text-white text-[15px] group-hover:text-blue-600 transition-colors">{app.patientName}</h4>
                <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mt-0.5">
                    <Clock size={12} /> {app.time} • {app.type}
                </div>
            </div>
        </div>
        <div className={`px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize ${app.status === 'in-progress' ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-300' :
            'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400'
            }`}>
            {app.status}
        </div>
    </motion.div>
);

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

export default function Dashboard() {
    const { data: appointments } = useQuery({
        queryKey: ['appointments'],
        queryFn: getAppointments
    });

    const { data: stats } = useQuery({
        queryKey: ['dashboardStats'],
        queryFn: getDashboardStats
    });

    const displayAppointments = appointments || [];
    const revenueData = stats?.revenueData || [];
    const treatmentData = stats?.treatmentData || [];
    const kpi = stats?.kpi || { totalPatients: 0, totalAppointments: 0, totalRevenue: 0, efficiency: 0 };

    return (
        <motion.div
            className="space-y-6 pb-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Hero Banner - Muted Gradient */}
            <motion.div variants={itemVariants} className="relative overflow-hidden rounded-[32px] p-8 md:p-10 shadow-xl shadow-blue-500/5">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-400 dark:from-blue-600 dark:to-blue-800 opacity-90"></div>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-white">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold mb-3 border border-white/20 shadow-sm">
                            <Activity size={12} /> Live Dashboard
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">Hello, Dr. Smith</h1>
                        <p className="text-blue-50 font-medium text-lg max-w-lg leading-relaxed opacity-90">
                            You have <span className="text-white font-bold underline decoration-2 underline-offset-4 decoration-white/30">{displayAppointments.length} appointments</span> today.
                        </p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-4 border border-white/20 min-w-[160px] shadow-lg">
                        <p className="text-xs font-semibold text-blue-50 uppercase tracking-wider mb-1">Total Revenue</p>
                        <h2 className="text-3xl font-bold tracking-tight">${kpi.totalRevenue.toLocaleString()}</h2>
                    </div>
                </div>
            </motion.div>

            {/* KPI Stats - Pastel Colors */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard title="Total Patients" value={kpi.totalPatients.toString()} icon={Users} trend="+12%" colorClass="bg-blue-50" />
                <KPICard title="Appointments" value={kpi.totalAppointments.toString()} icon={Calendar} trend="+5%" colorClass="bg-purple-50" />
                <KPICard title="Total Revenue" value={`$${kpi.totalRevenue.toLocaleString()}`} icon={Wallet} trend="+8.4%" colorClass="bg-emerald-50" />
                <KPICard title="Efficiency" value={`${kpi.efficiency}%`} icon={TrendingUp} trend="+2.1%" colorClass="bg-orange-50" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Chart Section */}
                <motion.div variants={itemVariants} className="lg:col-span-2 flex flex-col gap-6">
                    <Card className="p-8 min-h-[400px]">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">Revenue Overview</h3>
                                <p className="text-sm text-slate-400 mt-1 font-medium">Income Analysis (Last 7 Days)</p>
                            </div>
                            <div className="flex p-1 bg-slate-50 dark:bg-white/5 rounded-lg">
                                <button className="px-3 py-1 rounded-md bg-white dark:bg-white/10 shadow-sm text-xs font-semibold text-slate-700 dark:text-white">Week</button>
                                <button className="px-3 py-1 rounded-md hover:bg-white/50 text-xs font-semibold text-slate-400 transition-colors">Month</button>
                            </div>
                        </div>
                        <div className="h-[280px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={revenueData}>
                                    <defs>
                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
                                        dy={10}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            borderRadius: '16px',
                                            border: 'none',
                                            boxShadow: '0 4px 20px -5px rgba(0,0,0,0.1)',
                                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                            padding: '12px 16px',
                                            color: '#1e293b',
                                            fontSize: '14px',
                                            fontWeight: '600'
                                        }}
                                        cursor={{ stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '4 4' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#3b82f6"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorValue)"
                                        animationDuration={1500}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card className="p-6">
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Treatment Types</h3>
                            <div className="h-[200px] flex items-center justify-center relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={treatmentData}
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {treatmentData.map((_: any, index: number) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                    <span className="text-3xl font-bold text-slate-800 dark:text-white">{kpi.totalAppointments}</span>
                                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total</span>
                                </div>
                            </div>
                        </Card>
                    </div>
                </motion.div>

                {/* Side Panel - Upcoming Appointments */}
                <motion.div variants={itemVariants} className="lg:col-span-1">
                    <Card className="p-5 h-full flex flex-col">
                        <div className="flex justify-between items-center mb-6 px-1">
                            <h3 className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">Today's Schedule</h3>
                            <button className="text-blue-600 text-xs font-bold hover:bg-blue-50 px-2 py-1 rounded-md transition-colors">View All</button>
                        </div>

                        <div className="space-y-1 flex-1 overflow-y-auto custom-scrollbar pr-1">
                            {displayAppointments.length > 0 ? (
                                displayAppointments.map((app: Appointment) => (
                                    <AppointmentRow key={app.id} app={app} />
                                ))
                            ) : (
                                <div className="text-center text-slate-400 py-10">No appointments today</div>
                            )}
                        </div>

                        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-white/5">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4 px-1">Quick Actions</h4>
                            <div className="grid grid-cols-2 gap-3">
                                <button className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 text-xs font-bold hover:scale-[1.02] transition-transform active:scale-95 flex flex-col items-center gap-2">
                                    <Calendar size={20} /> New Booking
                                </button>
                                <button className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-300 text-xs font-bold hover:scale-[1.02] transition-transform active:scale-95 flex flex-col items-center gap-2">
                                    <Users size={20} /> Add Patient
                                </button>
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </motion.div>
    );
}
