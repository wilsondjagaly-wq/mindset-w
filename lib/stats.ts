
import { Habit, HabitLogs } from '../types';

const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const getStreak = (habitId: string, logs: HabitLogs): number => {
  let streak = 0;
  const today = new Date();
  
  // Check if today is completed
  const todayKey = `${habitId}:${formatDate(today)}`;
  if (logs[todayKey]) {
    streak = 1;
  } else {
    // If today is not done, streak starts from yesterday
    today.setDate(today.getDate() - 1);
    const yesterdayKey = `${habitId}:${formatDate(today)}`;
    if (!logs[yesterdayKey]) return 0; // No streak if yesterday also missed
  }

  let currentDate = new Date();
  if (!logs[todayKey]) {
      currentDate.setDate(currentDate.getDate() - 1);
  }

  // Check previous days
  while (true) {
    currentDate.setDate(currentDate.getDate() - 1);
    const dateKey = `${habitId}:${formatDate(currentDate)}`;
    if (logs[dateKey]) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};


export const getCompletionPercentage = (habit: Habit, logs: HabitLogs, period: 'week' | 'month' | 'total'): number => {
  const today = new Date();
  let totalDays = 0;
  let completedDays = 0;

  if (period === 'total') {
    const startDate = new Date(habit.createdAt);
    totalDays = Math.ceil((today.getTime() - startDate.getTime()) / (1000 * 3600 * 24)) + 1;
    if (totalDays <= 0) totalDays = 1;

    for (let i = 0; i < totalDays; i++) {
        const date = new Date(startDate);
        date.setDate(date.getDate() + i);
        const dateKey = `${habit.id}:${formatDate(date)}`;
        if (logs[dateKey]) {
            completedDays++;
        }
    }
  } else {
    const daysInPeriod = period === 'week' ? 7 : 30;
    totalDays = daysInPeriod;
    for (let i = 0; i < daysInPeriod; i++) {
        const date = new Date();
        date.setDate(today.getDate() - i);
        const dateKey = `${habit.id}:${formatDate(date)}`;
        if (logs[dateKey]) {
            completedDays++;
        }
    }
  }
  
  if (totalDays === 0) return 0;
  return Math.round((completedDays / totalDays) * 100);
};

export const getTodaysProgress = (habits: Habit[], logs: HabitLogs): number => {
    if(habits.length === 0) return 0;
    const todayStr = formatDate(new Date());
    const completedToday = habits.filter(h => logs[`${h.id}:${todayStr}`]).length;
    return Math.round((completedToday / habits.length) * 100);
}

export const getDaysOfWeek = (): Date[] => {
    const today = new Date();
    const dayOfWeek = today.getDay(); // Sunday - 0, Monday - 1
    const week = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        // Adjust to start week on Monday
        date.setDate(today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1) + i);
        week.push(date);
    }
    return week;
};
