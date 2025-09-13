
export interface Habit {
  id: string;
  name: string;
  icon: string;
  category: string;
  createdAt: string;
}

// Logs are stored as a flat object for easy lookup.
// Key format: `${habitId}:${YYYY-MM-DD}`
// Value: boolean (true if completed)
export type HabitLogs = Record<string, boolean>;
