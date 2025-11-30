import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, Users, CalendarDays,
    CreditCard, BarChart3, ShieldCheck,
    ChevronRight, Search, Bell, Command
} from 'lucide-react';
import { cn } from '../lib/utils';
import { ThemeToggle } from './ui/theme-toggle';

const NAV_ITEMS = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Patients', path: '/patients', icon: Users },
    { label: 'Appointments', path: '/appointments', icon: CalendarDays },
    { label: 'Accounts', path: '/accounts', icon: CreditCard },
    { label: 'Reports', path: '/reports', icon: BarChart3 },
    { label: 'Administrator', path: '/admin', icon: ShieldCheck },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [darkMode, setDarkMode] = useState(false);
    const location = useLocation();

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    return (
        <div className="flex h-screen bg-[#F2F2F7] dark:bg-black overflow-hidden selection:bg-blue-100 selection:text-blue-900">
            {/* Soft Gradient Background */}
            <div className="fixed top-0 left-0 w-full h-full bg-gradient-to-br from-white via-[#F2F2F7] to-[#E5E5EA] dark:from-black dark:via-[#1c1c1e] dark:to-black -z-20" />

            {/* Sidebar */}
            <aside
                className={cn(
                    "relative flex flex-col transition-all duration-500 cubic-bezier(0.2, 0.8, 0.2, 1) z-30 m-4 rounded-[28px] bg-white/60 dark:bg-[#1c1c1e]/60 backdrop-blur-xl border border-white/60 dark:border-white/10 shadow-sm",
                    sidebarOpen ? "w-[260px]" : "w-[84px]"
                )}
            >
                <div className="h-24 flex items-center justify-between px-7">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-[10px] bg-gradient-to-tr from-blue-500 to-blue-600 dark:from-white dark:to-gray-200 flex items-center justify-center text-white dark:text-black font-bold text-lg shadow-md shadow-blue-500/20">D</div>
                        <div className={cn("transition-all duration-300 overflow-hidden whitespace-nowrap", !sidebarOpen && "w-0 opacity-0")}>
                            <span className="font-bold text-lg text-slate-800 dark:text-white tracking-tight">Dentee</span>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 py-2 px-3 space-y-2 overflow-y-auto overflow-x-hidden custom-scrollbar">
                    {NAV_ITEMS.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={cn(
                                    "flex items-center gap-3.5 px-4 py-3 rounded-[20px] transition-all duration-200 group relative overflow-hidden",
                                    // Interactive Click Animation
                                    "active:scale-95 active:shadow-inner",
                                    isActive
                                        ? "bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] text-blue-600 dark:bg-white/10 dark:text-white dark:shadow-none translate-x-1"
                                        : "text-slate-500 hover:bg-white/60 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white hover:translate-x-1"
                                )}
                            >
                                <item.icon
                                    size={20}
                                    strokeWidth={isActive ? 2.5 : 2}
                                    className={cn(
                                        "transition-transform duration-300",
                                        isActive ? "scale-105" : "group-hover:scale-110",
                                        "group-active:scale-90"
                                    )}
                                />
                                <span className={cn(
                                    "text-[14px] font-medium transition-all duration-300 whitespace-nowrap",
                                    !sidebarOpen && "opacity-0 translate-x-10 absolute"
                                )}>
                                    {item.label}
                                </span>
                                {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r-full opacity-0 md:opacity-100 animate-fade-in" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-3 mt-auto space-y-1">

                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="flex items-center justify-center w-full p-2.5 rounded-[20px] text-slate-400 hover:bg-white/50 dark:hover:bg-white/5 transition-all active:scale-95"
                    >
                        {sidebarOpen ? <ChevronRight className="rotate-180" size={18} /> : <ChevronRight size={18} />}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative z-10">
                {/* Navbar */}
                <header className="h-20 flex items-center justify-between px-8 transition-all duration-300">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="hidden md:flex items-center bg-white/40 backdrop-blur-md dark:bg-[#1c1c1e]/40 rounded-[20px] px-4 py-2.5 w-72 shadow-sm focus-within:ring-2 focus-within:ring-blue-500/10 focus-within:bg-white dark:focus-within:bg-[#1c1c1e] transition-all group border border-white/40 dark:border-white/5 hover:bg-white/60">
                            <Search size={16} className="text-slate-400 group-focus-within:text-blue-500 dark:group-focus-within:text-white transition-colors" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="bg-transparent border-none focus:outline-none text-[14px] ml-3 w-full text-slate-800 dark:text-white placeholder:text-slate-400 font-medium"
                            />
                            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white/50 dark:bg-white/10 border border-white/20">
                                <Command size={10} className="text-slate-400" />
                                <span className="text-[10px] font-bold text-slate-400">K</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <ThemeToggle isDark={darkMode} toggleTheme={() => setDarkMode(!darkMode)} />

                        <button className="w-10 h-10 flex items-center justify-center text-slate-500 hover:bg-white hover:text-slate-800 hover:shadow-sm dark:hover:bg-white/10 rounded-full transition-all relative bg-white/30 dark:bg-[#1c1c1e]/30 active:scale-90 border border-white/30 dark:border-white/5">
                            <Bell size={18} />
                            <span className="absolute top-2.5 right-3 w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse"></span>
                        </button>
                        <div className="ml-2 w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center text-slate-600 dark:text-white font-bold border border-white/50 dark:border-white/10 cursor-pointer shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition-all text-sm">
                            JS
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto px-8 pb-8 scroll-smooth">
                    {/* Key on this div forces re-render animation on route change */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="max-w-[1400px] mx-auto"
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
};
