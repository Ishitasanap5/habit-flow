const ThemeSwitcher = ({ currentTheme, onThemeChange }) => {
  const themes = [
    { id: 'light', color: 'bg-white', label: '☀️' },
    { id: 'dark', color: 'bg-slate-800', label: '🌙' },
    { id: 'emerald', color: 'bg-emerald-600', label: '🌲' },
  ];

  return (
    <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-700 rounded-lg">
      {themes.map((t) => (
        <button
          key={t.id}
          onClick={() => onThemeChange(t.id)}
          className={`w-8 h-8 rounded-md flex items-center justify-center transition-all ${
            currentTheme === t.id ? 'ring-2 ring-indigo-500 scale-110 shadow-sm' : 'opacity-50 hover:opacity-100'
          } ${t.color}`}
        >
          <span className="text-xs">{t.label}</span>
        </button>
      ))}
    </div>
  );
};

export default ThemeSwitcher;