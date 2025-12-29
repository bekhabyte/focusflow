import type { Habit } from '../types';

interface HabitCheckboxProps {
  habit: Habit;
  onToggle: (habitId: string) => void;
}

export const HabitCheckbox = ({ habit, onToggle }: HabitCheckboxProps) => {
  return (
    <label className="flex items-center space-x-3 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 cursor-pointer transition-colors">
      <input
        type="checkbox"
        checked={habit.completed}
        onChange={() => onToggle(habit.id)}
        className="w-6 h-6 rounded border-gray-300 dark:border-gray-600 text-primary-500 focus:ring-primary-500 focus:ring-offset-0 cursor-pointer"
      />
      <span className={`text-lg flex-1 ${habit.completed ? 'text-gray-500 dark:text-gray-400 line-through' : 'text-gray-900 dark:text-white'}`}>
        {habit.name}
      </span>
    </label>
  );
};
