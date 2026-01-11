import React from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme'; // Custom hook for theme logic
import StatsCard from './components/StatsCard';
import AddHabitForm from './components/AddHabitForm';
import HabitList from './components/HabitList';
import ProgressBar from './components/ProgressBar';
import ThemeSwitcher from './components/ThemeSwitcher';

function App() {
  // 1. State Management
  const [habits, setHabits] = useLocalStorage('habits-v1', []);
  const [theme, setTheme] = useTheme(); // Manages 'light', 'dark', or 'emerald'

  // 2. Derived State
  const totalHabits = habits.length;
  const completedToday = habits.filter((h) => h.completed).length;
  const completionRate = totalHabits > 0 
    ? Math.round((completedToday / totalHabits) * 100) 
    : 0;

  // 3. Handlers
  const addHabit = (name) => {
    const newHabit = {
      id: crypto.randomUUID(),
      name,
      completed: false,
      streak: 0,
      createdAt: new Date().toISOString(),
    };
    setHabits([newHabit, ...habits]);
  };

  const toggleHabit = (id) => {
    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, completed: !habit.completed } : habit
    ));
  };

  const deleteHabit = (id) => {
    if (window.confirm('Delete this habit?')) {
      setHabits(habits.filter(habit => habit.id !== id));
    }
  };

  return (
    /* Theme-aware Wrapper */
    <div className={`min-h-screen transition-colors duration-500 font-sans selection:bg-indigo-200
      ${theme === 'dark' ? 'bg-slate-900 text-slate-100' : 
        theme === 'emerald' ? 'bg-emerald-900 text-emerald-50' : 
        'bg-slate-50 text-slate-900'}`}>

      {/* Header */}
      <header className="border-b border-white/10 sticky top-0 z-20 backdrop-blur-md bg-opacity-80 bg-inherit">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg">H</div>
            <h1 className="text-xl font-bold tracking-tight">HabitFlow</h1>
          </div>
          
          {/* Theme Switcher Component */}
          <ThemeSwitcher currentTheme={theme} onThemeChange={setTheme} />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatsCard title="Total Habits" value={totalHabits} icon="📋" theme={theme} />
          <StatsCard title="Completed" value={completedToday} icon="✅" theme={theme} />
          <StatsCard title="Success Rate" value={`${completionRate}%`} icon="🚀" theme={theme} />
        </div>

        {/* Main Dashboard Card */}
        <div className={`rounded-3xl shadow-2xl border transition-all duration-500 overflow-hidden
          ${theme === 'dark' ? 'bg-slate-800 border-slate-700 shadow-black/40' : 
            theme === 'emerald' ? 'bg-emerald-800 border-emerald-700 shadow-emerald-950/40' : 
            'bg-white border-slate-200 shadow-slate-200/50'}`}>
          
          <div className="p-6 md:p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold">My Dashboard</h2>
              <p className="opacity-60 text-sm mt-1">Master your routine, one day at a time.</p>
            </div>

            <AddHabitForm onAdd={addHabit} theme={theme} />

            {totalHabits > 0 && <ProgressBar progress={completionRate} theme={theme} />}

            <div className="mt-10">
              <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                <h3 className="font-semibold opacity-80">Current Habits</h3>
                <span className="text-sm opacity-50">{completedToday}/{totalHabits} Done</span>
              </div>
              
              <HabitList 
                habits={habits} 
                onToggle={toggleHabit} 
                onDelete={deleteHabit}
                theme={theme}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center py-8 opacity-40 text-sm">
        <p>Built with React, Tailwind & Custom Hooks • 2026</p>
      </footer>
    </div>
  );
}

export default App;