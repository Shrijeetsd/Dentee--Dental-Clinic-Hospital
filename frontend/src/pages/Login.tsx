import React, { useState } from 'react';
import { Mail, Lock, Info, Activity, Heart, Pill, Stethoscope } from 'lucide-react';
import { Button, Input, Card } from '../components/ui/UIComponents';
import { motion } from 'framer-motion';
import { login } from '../services/api';

interface LoginProps {
    onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
    const [email, setEmail] = useState('demo@dentee.com');
    const [password, setPassword] = useState('password');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            const data = await login({ email, password });
            localStorage.setItem('userInfo', JSON.stringify(data));
            onLogin();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setIsLoading(false);
        }
    };

    const floatVariants = {
        animate: {
            y: [0, -20, 0],
            transition: {
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut" as const
            }
        }
    };

    const floatDelayedVariants = {
        animate: {
            y: [0, -15, 0],
            transition: {
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut" as const,
                delay: 1
            }
        }
    };

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-[#F2F2F7] flex items-center justify-center">
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-teal-50 -z-20" />

            {/* Floating Elements */}
            <motion.div variants={floatVariants} animate="animate" className="absolute top-20 left-20 text-blue-200 opacity-60">
                <Stethoscope size={120} strokeWidth={1} />
            </motion.div>
            <motion.div variants={floatDelayedVariants} animate="animate" className="absolute bottom-20 right-20 text-teal-200 opacity-60">
                <Activity size={120} strokeWidth={1} />
            </motion.div>
            <motion.div variants={floatVariants} animate="animate" className="absolute top-1/3 right-1/4 text-purple-200 opacity-40">
                <Heart size={80} strokeWidth={1} />
            </motion.div>
            <motion.div variants={floatDelayedVariants} animate="animate" className="absolute bottom-1/3 left-1/4 text-orange-200 opacity-40">
                <Pill size={60} strokeWidth={1} />
            </motion.div>

            {/* Login Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-full max-w-md"
            >
                <Card className="p-8 md:p-10 bg-white/90 backdrop-blur-xl shadow-2xl border-white/50">
                    <div className="flex flex-col items-center mb-8">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-500 to-teal-400 flex items-center justify-center text-white font-bold text-3xl shadow-lg mb-4"
                        >
                            D
                        </motion.div>
                        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Welcome Back</h1>
                        <p className="text-slate-500 font-medium mt-1">Sign in to your dashboard</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            type="email"
                            placeholder="Email Address"
                            icon={Mail}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="h-14 text-lg"
                        />
                        <Input
                            type="password"
                            placeholder="Password"
                            icon={Lock}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="h-14 text-lg"
                        />

                        <Button
                            type="submit"
                            className="w-full h-14 text-lg font-semibold bg-slate-900 hover:bg-slate-800 shadow-xl shadow-slate-900/20"
                            isLoading={isLoading}
                        >
                            Sign In
                        </Button>
                        {error && <p className="text-red-500 text-center text-sm font-medium">{error}</p>}
                    </form>

                    <div className="mt-8 p-4 rounded-2xl bg-blue-50/80 border border-blue-100 flex items-start gap-3">
                        <div className="p-1 bg-blue-100 rounded-full text-blue-600 mt-0.5">
                            <Info size={16} />
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-blue-900">Demo Credentials</h4>
                            <p className="text-xs text-blue-700 mt-1 font-medium">Email: demo@dentee.com</p>
                            <p className="text-xs text-blue-700 font-medium">Password: password</p>
                        </div>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
}
