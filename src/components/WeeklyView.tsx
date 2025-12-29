import type { DailyProgress } from '../types';
import { getLast7Days, formatDate } from '../utils/storage';

interface WeeklyViewProps {
  dailyProgress: Record<string, DailyProgress>;
  maxPoints: number;
}

export const WeeklyView = ({ dailyProgress, maxPoints }: WeeklyViewProps) => {
  const last7Days = getLast7Days();
  const maxPointsInWeek = Math.max(
    ...last7Days.map(day => dailyProgress[day]?.points || 0),
    maxPoints,
    1
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Last 7 Days
      </h3>
      <div className="space-y-4">
        {last7Days.map((dateKey) => {
          const progress = dailyProgress[dateKey];
          const points = progress?.points || 0;
          const percentage = maxPointsInWeek > 0 ? (points / maxPointsInWeek) * 100 : 0;

          return (
            <div key={dateKey} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  {formatDate(dateKey)}
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {points} {points === 1 ? 'point' : 'points'}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-primary-500 dark:bg-primary-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
