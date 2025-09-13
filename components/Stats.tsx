import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Habit, HabitLogs } from '../types';
import { getCompletionPercentage, getTodaysProgress } from '../lib/stats';

interface StatsProps {
  habits: Habit[];
  logs: HabitLogs;
}

const Stats: React.FC<StatsProps> = ({ habits, logs }) => {
  const weeklyData = useMemo(() => {
    return habits.map(habit => ({
      name: habit.icon,
      "Taux de complétion (%)": getCompletionPercentage(habit, logs, 'week'),
      habitName: habit.name,
    }));
  }, [habits, logs]);

  const totalProgressToday = useMemo(() => {
    return getTodaysProgress(habits, logs);
  }, [habits, logs]);

  if (habits.length === 0) {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
            <p className="text-gray-500">Ajoute des habitudes pour voir tes statistiques ici</p>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
             <h3 className="font-semibold text-lg mb-1 text-gray-700">Progrès du jour</h3>
             <p className="text-sm text-gray-500 mb-4">Votre discipline aujourd'hui.</p>
             <div className="relative h-4 w-full bg-gray-200 rounded-full">
                <div 
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-500 to-orange-400 rounded-full transition-all duration-500"
                    style={{width: `${totalProgressToday}%`}}
                ></div>
             </div>
             <p className="text-right mt-2 font-bold text-orange-500">{totalProgressToday}%</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-lg mb-4 text-gray-700">Performance Hebdomadaire</h3>
            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                <BarChart data={weeklyData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{fontSize: 16}}/>
                    <YAxis unit="%" />
                    <Tooltip 
                        contentStyle={{
                            borderRadius: '0.5rem',
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                            border: '1px solid #e5e7eb'
                        }}
                        labelFormatter={(value, payload) => payload[0]?.payload.habitName}
                    />
                    <Legend wrapperStyle={{paddingTop: '20px'}}/>
                    <Bar dataKey="Taux de complétion (%)" fill="#f97316" radius={[4, 4, 0, 0]} />
                </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    </div>
  );
};

export default Stats;