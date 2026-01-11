import React from 'react';

const HabitItem = ({ habit, onToggle, onDelete }) => {
  return (
    <div className="group flex items-center justify-between p-4 mb-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-indigo-200 hover:shadow-md transition-all duration-200">
      <div className="flex items-center gap-4">
        {/* Checkbox Toggle */}
        <button
          onClick={() => onToggle(habit.id)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            habit.completed 
            ? 'bg-green-500 border-green-500 text-white' 
            : 'border-slate-300 bg-white hover:border-indigo-500'
          }`}
        >
          {habit.completed && <span className="text-xs">✓</span>}
        </button>

        {/* Habit Name */}
        <span className={`font-medium transition-all ${
          habit.completed ? 'text-slate-400 line-through' : 'text-slate-700'
        }`}>
          {habit.name}
        </span>
      </div>

      {/* Delete Button - Visible on hover */}
      <button
        onClick={() => onDelete(habit.id)}
        className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-500 transition-all"
        title="Delete Habit"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};

export default HabitItem;