import { useState } from 'react';

interface ReflectionInputProps {
  reflection: string;
  onSave: (reflection: string) => void;
}

export const ReflectionInput = ({ reflection, onSave }: ReflectionInputProps) => {
  const [value, setValue] = useState(reflection);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    onSave(value);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        End-of-Day Reflection (Optional)
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        What went well today?
      </p>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Share your thoughts... (optional)"
        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
        rows={4}
      />
      <div className="flex items-center justify-between">
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
        >
          Save Reflection
        </button>
        {isSaved && (
          <span className="text-sm text-primary-600 dark:text-primary-400">
            Saved!
          </span>
        )}
      </div>
    </div>
  );
};
