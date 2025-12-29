export interface Habit {
  id: string;
  name: string;
  completed: boolean;
  paused: boolean;
  order: number;
  createdAt: string;
}

export interface DailyProgress {
  points: number;
  reflection: string;
  habitsCompleted: string[];
}

export interface Settings {
  dailyTarget: number;
  notificationsEnabled: boolean;
  darkMode: boolean;
}

export interface AppData {
  habits: Habit[];
  dailyProgress: Record<string, DailyProgress>;
  settings: Settings;
  initialized: boolean;
}
