
import React from 'react';
import { Habit, HabitLogs } from '../types';
import HabitCard from './HabitCard';

interface HabitGridProps {
  habits: Habit[];
  logs: HabitLogs;
  onToggleLog: (habitId: string, date: string) => void;
  onEditHabit: (habit: Habit) => void;
}

const HabitGrid: React.FC<HabitGridProps> = ({ habits, logs, onToggleLog, onEditHabit }) => {
  return (
    <div className="space-y-4">
      {habits.map(habit => (
        <HabitCard
          key={habit.id}
          habit={habit}
          logs={logs}
          onToggleLog={onToggleLog}
          onEditHabit={onEditHabit}
        />
      ))}
    </div>
  );
};

export default HabitGrid;
