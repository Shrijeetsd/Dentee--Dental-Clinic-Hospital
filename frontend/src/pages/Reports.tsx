
import type { ElementType } from 'react';
import { BarChart3, FileText, Settings, ChevronRight, type LucideProps } from 'lucide-react';
import { Card } from '../components/ui/UIComponents';
import { motion } from 'framer-motion';

interface ReportCategoryProps {
    title: string;
    icon: ElementType;
    colorClass: string;
    items: string[];
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

const ReportCategory = ({ title, icon: Icon, colorClass, items }: ReportCategoryProps) => (
    <motion.div variants={itemVariants} className="h-full">
        <Card className="p-6 h-full flex flex-col">
            <div className={`w-12 h-12 rounded-2xl ${colorClass} flex items-center justify-center mb-6`}>
                <Icon size={24} className={colorClass.replace('bg-', 'text-').replace('-50', '-600')} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">{title}</h3>
            <div className="space-y-3 flex-1">
                {items.map((item: string) => (
                    <button key={item} className="w-full flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-all group text-left">
                        <span className="font-semibold text-slate-700 dark:text-slate-300 text-sm">{item}</span>
                        <ChevronRight size={16} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
                    </button>
                ))}
            </div>
        </Card>
    </motion.div>
);

export default function Reports() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    return (
        <motion.div
            className="space-y-8 pb-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.div variants={itemVariants}>
                <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Reports</h1>
                <p className="text-slate-500 font-medium mt-1">Analytics and insights</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ReportCategory
                    title="Financial"
                    icon={DollarSignIcon}
                    colorClass="bg-emerald-50"
                    items={['Revenue Analysis', 'Daily Collections', 'Expense Report', 'Outstanding Dues']}
                />
                <ReportCategory
                    title="Clinical"
                    icon={ActivityIcon}
                    colorClass="bg-blue-50"
                    items={['Treatment Summary', 'Patient Demographics', 'Appointment Trends', 'New vs Returning']}
                />
                <ReportCategory
                    title="Operational"
                    icon={BarChart3}
                    colorClass="bg-purple-50"
                    items={['Staff Performance', 'Inventory Usage', 'Chair Utilization', 'Feedback Summary']}
                />
            </div>
        </motion.div>
    );
}

// Icons wrapper to avoid conflict
const DollarSignIcon = (props: LucideProps) => <FileText {...props} />;
const ActivityIcon = (props: LucideProps) => <Settings {...props} />;
