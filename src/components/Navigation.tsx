type View = 'daily' | 'weekly' | 'management';

interface NavigationProps {
  currentView: View;
  onChangeView: (view: View) => void;
}

export const Navigation = ({ currentView, onChangeView }: NavigationProps) => {
  const tabs: { id: View; label: string }[] = [
    { id: 'daily', label: 'Home' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'management', label: 'Management' },
  ];

  return (
    <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex space-x-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onChangeView(tab.id)}
              className={`px-6 py-3 font-medium transition-colors ${
                currentView === tab.id
                  ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 dark:border-primary-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};
