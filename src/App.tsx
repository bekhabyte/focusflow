import { useState, useEffect } from 'react';
import type { AppData, Habit } from './types';
import {
  loadData,
  saveData,
  getTodayKey,
  getTodayProgress,
  updateTodayProgress,
} from './utils/storage';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { DailyView } from './components/DailyView';
import { WeeklyView } from './components/WeeklyView';
import { ReflectionInput } from './components/ReflectionInput';
import { HabitManagement } from './components/HabitManagement';

type View = 'daily' | 'weekly' | 'management';

function App() {
  const [data, setData] = useState<AppData>(loadData());
  const [currentView, setCurrentView] = useState<View>('daily');

  useEffect(() => {
    const root = document.documentElement;
    if (data.settings.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [data.settings.darkMode]);

  useEffect(() => {
    saveData(data);
  }, [data]);

  useEffect(() => {
    const resetDailyCompletions = () => {
      const todayKey = getTodayKey();
      const todayProgress = data.dailyProgress[todayKey];

      if (!todayProgress || todayProgress.habitsCompleted.length === 0) {
        setData(prev => ({
          ...prev,
          habits: prev.habits.map(h => ({ ...h, completed: false })),
        }));
      } else {
        setData(prev => ({
          ...prev,
          habits: prev.habits.map(h => ({
            ...h,
            completed: todayProgress.habitsCompleted.includes(h.id),
          })),
        }));
      }
    };

    resetDailyCompletions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleDarkMode = () => {
    setData(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        darkMode: !prev.settings.darkMode,
      },
    }));
  };

  const handleToggleHabit = (habitId: string) => {
    const habit = data.habits.find(h => h.id === habitId);
    if (!habit) return;

    const newCompleted = !habit.completed;
    const todayProgress = getTodayProgress(data);
    
    let newHabitsCompleted = [...todayProgress.habitsCompleted];
    if (newCompleted) {
      if (!newHabitsCompleted.includes(habitId)) {
        newHabitsCompleted.push(habitId);
      }
    } else {
      newHabitsCompleted = newHabitsCompleted.filter(id => id !== habitId);
    }

    const newPoints = newHabitsCompleted.length;

    setData(prev => {
      const newData = {
        ...prev,
        habits: prev.habits.map(h =>
          h.id === habitId ? { ...h, completed: newCompleted } : h
        ),
      };

      return updateTodayProgress(newData, {
        ...todayProgress,
        points: newPoints,
        habitsCompleted: newHabitsCompleted,
      });
    });
  };

  const handleUpdateTarget = (target: number) => {
    setData(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        dailyTarget: target,
      },
    }));
  };

  const handleSaveReflection = (reflection: string) => {
    const todayProgress = getTodayProgress(data);
    setData(prev => updateTodayProgress(prev, {
      ...todayProgress,
      reflection,
    }));
  };

  const handleAddHabit = (name: string) => {
    const newHabit: Habit = {
      id: `habit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name,
      completed: false,
      paused: false,
      order: data.habits.length,
      createdAt: new Date().toISOString(),
    };
    setData(prev => ({
      ...prev,
      habits: [...prev.habits, newHabit],
    }));
  };

  const handleEditHabit = (habitId: string, name: string) => {
    setData(prev => ({
      ...prev,
      habits: prev.habits.map(h =>
        h.id === habitId ? { ...h, name } : h
      ),
    }));
  };

  const handleDeleteHabit = (habitId: string) => {
    setData(prev => ({
      ...prev,
      habits: prev.habits.filter(h => h.id !== habitId),
    }));
  };

  const handleTogglePause = (habitId: string) => {
    setData(prev => ({
      ...prev,
      habits: prev.habits.map(h =>
        h.id === habitId ? { ...h, paused: !h.paused, completed: false } : h
      ),
    }));
  };

  const handleReorder = (habitId: string, direction: 'up' | 'down') => {
    const sortedHabits = [...data.habits].sort((a, b) => a.order - b.order);
    const index = sortedHabits.findIndex(h => h.id === habitId);
    
    if (direction === 'up' && index > 0) {
      const temp = sortedHabits[index].order;
      sortedHabits[index].order = sortedHabits[index - 1].order;
      sortedHabits[index - 1].order = temp;
    } else if (direction === 'down' && index < sortedHabits.length - 1) {
      const temp = sortedHabits[index].order;
      sortedHabits[index].order = sortedHabits[index + 1].order;
      sortedHabits[index + 1].order = temp;
    }

    setData(prev => ({
      ...prev,
      habits: sortedHabits,
    }));
  };

  const todayProgress = getTodayProgress(data);
  const activeHabits = data.habits.filter(h => !h.paused);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header settings={data.settings} onToggleDarkMode={handleToggleDarkMode} />
      <Navigation currentView={currentView} onChangeView={setCurrentView} />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        {currentView === 'daily' && (
          <div className="space-y-6">
            <DailyView
              habits={data.habits}
              settings={data.settings}
              todayProgress={todayProgress}
              onToggleHabit={handleToggleHabit}
              onUpdateTarget={handleUpdateTarget}
            />
            <ReflectionInput
              reflection={todayProgress.reflection}
              onSave={handleSaveReflection}
            />
          </div>
        )}

        {currentView === 'weekly' && (
          <WeeklyView
            dailyProgress={data.dailyProgress}
            maxPoints={activeHabits.length}
          />
        )}

        {currentView === 'management' && (
          <HabitManagement
            habits={data.habits}
            onAddHabit={handleAddHabit}
            onEditHabit={handleEditHabit}
            onDeleteHabit={handleDeleteHabit}
            onTogglePause={handleTogglePause}
            onReorder={handleReorder}
          />
        )}
      </main>
    </div>
  );
}

export default App;
