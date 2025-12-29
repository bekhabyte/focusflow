import { useState } from 'react';
import type { Habit } from '../types';

interface HabitManagementProps {
  habits: Habit[];
  onAddHabit: (name: string) => void;
  onEditHabit: (habitId: string, name: string) => void;
  onDeleteHabit: (habitId: string) => void;
  onTogglePause: (habitId: string) => void;
  onReorder: (habitId: string, direction: 'up' | 'down') => void;
}

export const HabitManagement = ({
  habits,
  onAddHabit,
  onEditHabit,
  onDeleteHabit,
  onTogglePause,
  onReorder,
}: HabitManagementProps) => {
  const [newHabitName, setNewHabitName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const sortedHabits = [...habits].sort((a, b) => a.order - b.order);
  const activeCount = habits.filter(h => !h.paused).length;

  const handleAdd = () => {
    if (newHabitName.trim()) {
      onAddHabit(newHabitName.trim());
      setNewHabitName('');
    }
  };

  const handleEdit = (habitId: string) => {
    if (editingName.trim()) {
      onEditHabit(habitId, editingName.trim());
      setEditingId(null);
      setEditingName('');
    }
  };

  const startEdit = (habit: Habit) => {
    setEditingId(habit.id);
    setEditingName(habit.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingName('');
  };

  const handleDelete = (habitId: string) => {
    if (deleteConfirmId === habitId) {
      onDeleteHabit(habitId);
      setDeleteConfirmId(null);
    } else {
      setDeleteConfirmId(habitId);
      setTimeout(() => setDeleteConfirmId(null), 3000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Habit Management
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Total Habits: {habits.length} | Active: {activeCount} | Paused: {habits.length - activeCount}
        </p>

        <div className="flex space-x-2">
          <input
            type="text"
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="New habit name..."
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
          <button
            onClick={handleAdd}
            className="px-6 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors font-medium"
          >
            ➕ Add
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {sortedHabits.map((habit, index) => (
          <div
            key={habit.id}
            className={`bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 ${
              habit.paused ? 'opacity-60' : ''
            }`}
          >
            {editingId === habit.id ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleEdit(habit.id);
                    if (e.key === 'Escape') cancelEdit();
                  }}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  autoFocus
                />
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(habit.id)}
                    className="px-3 py-1 bg-primary-500 hover:bg-primary-600 text-white rounded text-sm transition-colors"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="px-3 py-1 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-gray-900 dark:text-white rounded text-sm transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  <span className={`text-lg ${habit.paused ? 'text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-white'}`}>
                    {habit.name}
                    {habit.paused && <span className="text-sm ml-2">(Paused)</span>}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onReorder(habit.id, 'up')}
                    disabled={index === 0}
                    className="p-1 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Move up"
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => onReorder(habit.id, 'down')}
                    disabled={index === sortedHabits.length - 1}
                    className="p-1 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Move down"
                  >
                    ↓
                  </button>
                  <button
                    onClick={() => onTogglePause(habit.id)}
                    className="px-3 py-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded text-sm transition-colors"
                  >
                    {habit.paused ? '▶️ Unpause' : '⏸ Pause'}
                  </button>
                  <button
                    onClick={() => startEdit(habit)}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900 hover:bg-blue-200 dark:hover:bg-blue-800 text-blue-900 dark:text-blue-100 rounded text-sm transition-colors"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(habit.id)}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      deleteConfirmId === habit.id
                        ? 'bg-red-500 hover:bg-red-600 text-white'
                        : 'bg-red-100 dark:bg-red-900 hover:bg-red-200 dark:hover:bg-red-800 text-red-900 dark:text-red-100'
                    }`}
                  >
                    {deleteConfirmId === habit.id ? '🗑 Confirm?' : '🗑 Delete'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
