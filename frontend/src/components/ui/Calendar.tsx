import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay, isToday } from 'date-fns';
import { cn } from '../../lib/utils';

interface CalendarProps {
    className?: string;
    selectedDate?: Date;
    onDateSelect?: (date: Date) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ className, selectedDate = new Date(), onDateSelect }) => {
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

    const renderHeader = () => {
        return (
            <div className="flex items-center justify-between mb-4 px-2">
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                    {format(currentMonth, 'MMMM yyyy')}
                </h2>
                <div className="flex gap-1">
                    <button onClick={prevMonth} className="p-1 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full transition-colors">
                        <ChevronLeft size={20} className="text-slate-600 dark:text-slate-400" />
                    </button>
                    <button onClick={nextMonth} className="p-1 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full transition-colors">
                        <ChevronRight size={20} className="text-slate-600 dark:text-slate-400" />
                    </button>
                </div>
            </div>
        );
    };

    const renderDays = () => {
        const days = [];
        const startDate = startOfWeek(currentMonth);

        for (let i = 0; i < 7; i++) {
            days.push(
                <div key={i} className="text-center text-xs font-bold text-slate-400 uppercase tracking-wider py-2">
                    {format(addDays(startDate, i), 'EEEEE')}
                </div>
            );
        }

        return <div className="grid grid-cols-7 mb-2">{days}</div>;
    };

    const renderCells = () => {
        const monthStart = startOfMonth(currentMonth);
        const monthEnd = endOfMonth(monthStart);
        const startDate = startOfWeek(monthStart);
        const endDate = endOfWeek(monthEnd);

        const rows = [];
        let days = [];
        let day = startDate;
        let formattedDate = '';

        while (day <= endDate) {
            for (let i = 0; i < 7; i++) {
                formattedDate = format(day, 'd');
                const cloneDay = day;

                days.push(
                    <div
                        key={day.toString()}
                        className={cn(
                            "aspect-square flex items-center justify-center relative cursor-pointer rounded-full transition-all duration-200 text-sm font-medium",
                            !isSameMonth(day, monthStart)
                                ? "text-slate-300 dark:text-slate-700"
                                : isSameDay(day, selectedDate)
                                    ? "bg-slate-900 text-white shadow-md dark:bg-white dark:text-black"
                                    : isToday(day)
                                        ? "text-blue-600 bg-blue-50 font-bold dark:text-blue-400 dark:bg-blue-900/20"
                                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
                        )}
                        onClick={() => onDateSelect && onDateSelect(cloneDay)}
                    >
                        {formattedDate}
                        {isToday(day) && !isSameDay(day, selectedDate) && (
                            <div className="absolute bottom-1.5 w-1 h-1 bg-blue-600 rounded-full" />
                        )}
                    </div>
                );
                day = addDays(day, 1);
            }
            rows.push(
                <div key={day.toString()} className="grid grid-cols-7 gap-1">
                    {days}
                </div>
            );
            days = [];
        }
        return <div className="space-y-1">{rows}</div>;
    };

    return (
        <div className={cn("w-full", className)}>
            {renderHeader()}
            {renderDays()}
            {renderCells()}
        </div>
    );
};
