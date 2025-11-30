import React, { type ReactNode } from 'react';
import { type LucideIcon, X } from 'lucide-react';
import { cn } from '../../lib/utils';

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline' | 'glass';
    size?: 'sm' | 'md' | 'lg';
    icon?: LucideIcon;
    isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    children, variant = 'primary', size = 'md', className, icon: Icon, isLoading, disabled, ...props
}) => {
    const variants = {
        primary: 'bg-slate-800 text-white hover:bg-slate-700 shadow-lg shadow-slate-800/20 active:scale-[0.98] dark:bg-white dark:text-black dark:hover:bg-gray-100 dark:shadow-white/10',
        secondary: 'bg-white text-slate-700 hover:bg-gray-50 border border-gray-100 shadow-sm active:scale-[0.98] dark:bg-white/10 dark:text-white dark:hover:bg-white/20 dark:border-white/5',
        danger: 'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 active:scale-[0.98]',
        ghost: 'hover:bg-slate-100/50 text-slate-600 hover:text-slate-900 dark:hover:bg-white/10 dark:text-slate-400 dark:hover:text-white',
        outline: 'border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:text-slate-200',
        glass: 'bg-white/40 backdrop-blur-md text-slate-800 hover:bg-white/60 border border-white/30 active:scale-[0.98] dark:text-white dark:hover:bg-white/10',
    };

    const sizes = {
        sm: 'h-8 px-3 text-xs rounded-full',
        md: 'h-10 px-5 text-[14px] rounded-full',
        lg: 'h-12 px-7 text-[15px] rounded-full',
    };

    return (
        <button
            className={cn(
                'flex items-center justify-center gap-2 font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed tracking-tight',
                variants[variant],
                sizes[size],
                className
            )}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? <span className="animate-spin h-3.5 w-3.5 border-2 border-current border-t-transparent rounded-full" /> : Icon && <Icon size={18} strokeWidth={2} />}
            {children}
        </button>
    );
};

// --- Card ---
export const Card: React.FC<{ children: ReactNode; className?: string; noHover?: boolean; onClick?: () => void }> = ({ children, className, noHover, onClick }) => (
    <div
        onClick={onClick}
        className={cn(
            "bg-white/80 dark:bg-[#1c1c1e]/80 backdrop-blur-xl rounded-[28px] shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-white/60 dark:border-white/5 relative overflow-hidden",
            !noHover && "hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-500 ease-out",
            className
        )}>
        {children}
    </div>
);

// --- Input ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: LucideIcon;
}
export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ label, error, className, icon: Icon, ...props }, ref) => (
    <div className="flex flex-col gap-2 w-full group">
        {label && <label className="text-[13px] font-semibold text-slate-500 ml-3 dark:text-slate-400">{label}</label>}
        <div className="relative transition-all duration-300 transform origin-left">
            {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 transition-colors group-focus-within:text-blue-500" />}
            <input
                ref={ref}
                className={cn(
                    "flex h-12 w-full rounded-2xl border-none bg-slate-50/50 px-5 text-[15px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:bg-white transition-all dark:bg-white/5 dark:text-white dark:focus:bg-white/10 shadow-sm",
                    Icon && "pl-12",
                    error && "bg-red-50 text-red-900 focus:ring-red-200",
                    className
                )}
                {...props}
            />
        </div>
        {error && <span className="text-xs text-red-500 ml-3 animate-slide-up">{error}</span>}
    </div>
));
Input.displayName = "Input";

// --- Select ---
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    options: { label: string; value: string }[];
}
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(({ label, error, options, className, ...props }, ref) => (
    <div className="flex flex-col gap-2 w-full group">
        {label && <label className="text-[13px] font-semibold text-slate-500 ml-3 dark:text-slate-400">{label}</label>}
        <div className="relative">
            <select
                ref={ref}
                className={cn(
                    "flex h-12 w-full appearance-none rounded-2xl border-none bg-slate-50/50 px-5 py-2 text-[15px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:bg-white transition-all dark:bg-white/5 dark:text-white shadow-sm",
                    error && "bg-red-50 text-red-900 focus:ring-red-200",
                    className
                )}
                {...props}
            >
                <option value="" disabled>Select an option</option>
                {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                <svg className="h-4 w-4 fill-current opacity-70" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
            </div>
        </div>
        {error && <span className="text-xs text-red-500 ml-3 animate-slide-up">{error}</span>}
    </div>
));
Select.displayName = "Select";

// --- Modal ---
interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
}
export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-200/40 dark:bg-black/40 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            />
            {/* Modal Content */}
            <div className="relative w-full max-w-lg bg-white dark:bg-[#1c1c1e] rounded-[32px] shadow-2xl p-8 animate-scale-in border border-white/50 dark:border-white/5">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white">{title}</h2>
                    <button onClick={onClose} className="p-2 bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 rounded-full transition-all active:scale-90">
                        <X className="w-5 h-5 text-slate-500" />
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
};
