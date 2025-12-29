interface ProgressBarProps {
  current: number;
  max: number;
}

export const ProgressBar = ({ current, max }: ProgressBarProps) => {
  const percentage = max > 0 ? Math.min((current / max) * 100, 100) : 0;

  return (
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
      <div
        className="bg-primary-500 dark:bg-primary-400 h-full rounded-full transition-all duration-500 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};
