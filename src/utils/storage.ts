import type { AppData, Habit, DailyProgress, Settings } from '../types';

const STORAGE_KEY = 'focusflow_data';

const DEFAULT_HABITS: Omit<Habit, 'id' | 'createdAt' | 'order'>[] = [
  { name: 'Wake up early', completed: false, paused: false },
  { name: 'Study / Coding', completed: false, paused: false },
  { name: 'Read / Article', completed: false, paused: false },
  { name: 'BSI (Brainstorming / Silent thinking / Meditation)', completed: false, paused: false },
  { name: 'Walking', completed: false, paused: false },
  { name: 'Self-care (basic hygiene tasks)', completed: false, paused: false },
  { name: 'Social Media ≤ 2 hours', completed: false, paused: false },
  { name: 'Deep Work (60–90 minutes)', completed: false, paused: false },
  { name: '5× Prayer', completed: false, paused: false },
  { name: 'Stretching (5–10 minutes)', completed: false, paused: false },
];

export const getDefaultHabits = (): Habit[] => {
  const now = new Date().toISOString();
  return DEFAULT_HABITS.map((habit, index) => ({
    ...habit,
    id: `habit_${Date.now()}_${index}`,
    createdAt: now,
    order: index,
  }));
};

const getDefaultSettings = (): Settings => ({
  dailyTarget: 5,
  notificationsEnabled: false,
  darkMode: false,
});

export const loadData = (): AppData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored) as AppData;
      if (data.initialized) {
        return data;
      }
    }
  } catch (error) {
    console.error('Error loading data:', error);
  }

  return {
    habits: getDefaultHabits(),
    dailyProgress: {},
    settings: getDefaultSettings(),
    initialized: true,
  };
};

export const saveData = (data: AppData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data:', error);
  }
};

export const getTodayKey = (): string => {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
};

export const getDateKey = (date: Date): string => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

export const getLast7Days = (): string[] => {
  const days: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push(getDateKey(date));
  }
  return days;
};

export const formatDate = (dateKey: string): string => {
  const [year, month, day] = dateKey.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

export const formatFullDate = (dateKey: string): string => {
  const [year, month, day] = dateKey.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
};

export const getTodayProgress = (data: AppData): DailyProgress => {
  const todayKey = getTodayKey();
  return data.dailyProgress[todayKey] || {
    points: 0,
    reflection: '',
    habitsCompleted: [],
  };
};

export const updateTodayProgress = (data: AppData, progress: DailyProgress): AppData => {
  const todayKey = getTodayKey();
  return {
    ...data,
    dailyProgress: {
      ...data.dailyProgress,
      [todayKey]: progress,
    },
  };
};
