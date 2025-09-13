import React from 'react';
import { Habit, HabitLogs } from '../types';
import { getStreak } from '../lib/stats';

interface HabitCardProps {
  habit: Habit;
  logs: HabitLogs;
  onToggleLog: (habitId: string, date: string) => void;
  onEditHabit: (habit: Habit) => void;
}

const weekDays = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

const getPast7Days = (): Date[] => {
  return Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d;
  }).reverse();
};

const EditIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
);

const HabitCard: React.FC<HabitCardProps> = ({ habit, logs, onToggleLog, onEditHabit }) => {
  const streak = getStreak(habit.id, logs);
  const days = getPast7Days();

  const getMotivationalMessage = (s: number) => {
    if (s === 0) return "Commençons une nouvelle série !";
    if (s === 1) return "Premier jour, bravo ! 🔥";
    if (s > 1 && s < 7) return `Série de ${s} jours, continuez ! 💪`;
    if (s >= 7 && s < 14) return `Série de ${s} jours ! Quelle discipline ! ✨`;
    return `Incroyable ! ${s} jours de suite ! 🚀`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 transition-shadow hover:shadow-md">
      <div className="flex flex-col sm:flex-row items-start justify-between gap-4 sm:gap-2">
        <div className="flex items-center gap-4">
          <span className="text-4xl">{habit.icon}</span>
          <div>
            <h3 className="text-xl font-semibold text-gray-800 break-words">{habit.name}</h3>
            <span className="text-sm text-gray-500">{habit.category}</span>
          </div>
        </div>
        <div className="text-left sm:text-right flex-shrink-0">
           <div className="flex items-center justify-start sm:justify-end gap-2 text-orange-500 font-bold">
                <span className="text-2xl">🔥</span>
                <span className="text-lg">{streak}</span>
           </div>
           <p className="text-xs text-gray-400">{getMotivationalMessage(streak)}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex gap-2 flex-wrap justify-center sm:justify-start">
          {days.map((day, index) => {
            const dateString = formatDate(day);
            const isCompleted = logs[`${habit.id}:${dateString}`] || false;
            const isToday = formatDate(new Date()) === dateString;
            
            return (
              <div key={dateString} className="flex flex-col items-center gap-1">
                <span className={`text-xs font-medium ${isToday ? 'text-orange-500' : 'text-gray-400'}`}>
                  {weekDays[day.getDay() === 0 ? 6 : day.getDay() - 1]}
                </span>
                <button
                  onClick={() => onToggleLog(habit.id, dateString)}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                    isCompleted
                      ? 'bg-orange-500 border-orange-500 text-white'
                      : 'bg-gray-100 border-gray-200 hover:border-orange-400'
                  }`}
                >
                  {isCompleted ? '✔' : ''}
                </button>
                 <span className={`text-xs font-medium ${isToday ? 'text-orange-500' : 'text-gray-400'}`}>
                    {day.getDate()}
                </span>
              </div>
            );
          })}
        </div>
        <button 
          onClick={() => onEditHabit(habit)}
          className="p-2 text-gray-400 hover:text-orange-600 rounded-full self-end sm:self-center"
          aria-label="Modifier l'habitude"
        >
          <EditIcon />
        </button>
      </div>
    </div>
  );
};

export default HabitCard;