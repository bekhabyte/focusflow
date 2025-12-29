import type { Habit, Settings, DailyProgress } from '../types';
import { HabitCheckbox } from './HabitCheckbox';
import { ProgressBar } from './ProgressBar';
import { formatFullDate, getTodayKey } from '../utils/storage';

interface DailyViewProps {
  habits: Habit[];
  settings: Settings;
  todayProgress: DailyProgress;
  onToggleHabit: (habitId: string) => void;
  onUpdateTarget: (target: number) => void;
}

export const DailyView = ({
  habits,
  settings,
  todayProgress,
  onToggleHabit,
  onUpdateTarget,
}: DailyViewProps) => {
  const activeHabits = habits.filter(h => !h.paused).sort((a, b) => a.order - b.order);
  const maxPoints = activeHabits.length;
  const currentPoints = todayProgress.points;
  const targetMet = currentPoints >= settings.dailyTarget;

  const getMessage = () => {
    if (targetMet) {
      return {
        text: 'Good work. You did enough today.',
        color: 'text-primary-600 dark:text-primary-400',
      };
    }
    if (currentPoints > 0) {
      return {
        text: 'Some progress logged. Tomorrow is another chance.',
        color: 'text-gray-600 dark:text-gray-400',
      };
    }
    return null;
  };

  const message = getMessage();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-4">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {formatFullDate(getTodayKey())}
          </h2>
          <div className="flex items-center justify-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <span className="text-gray-600 dark:text-gray-400">Target:</span>
              <input
                type="number"
                min="1"
                max={maxPoints}
                value={settings.dailyTarget}
                onChange={(e) => onUpdateTarget(Math.max(1, Math.min(maxPoints, parseInt(e.target.value) || 1)))}
                className="w-16 px-2 py-1 text-center border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              Progress: <span className="font-semibold text-gray-900 dark:text-white">{currentPoints} / {settings.dailyTarget}</span>
            </div>
          </div>
        </div>

        <ProgressBar current={currentPoints} max={settings.dailyTarget} />

        {message && (
          <p className={`text-center text-sm font-medium ${message.color}`}>
            {message.text}
          </p>
        )}
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white px-1">
          Today's Habits ({activeHabits.length})
        </h3>
        {activeHabits.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No active habits. Go to Management to add or unpause habits.
          </div>
        ) : (
          activeHabits.map((habit) => (
            <HabitCheckbox
              key={habit.id}
              habit={habit}
              onToggle={onToggleHabit}
            />
          ))
        )}
      </div>
    </div>
  );
};
