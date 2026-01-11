import React from 'react';
import HabitItem from './HabitItem';

const HabitList = ({ habits, onToggle, onDelete }) => {
  if (habits.length === 0) {
    return (
      <div className="text-center py-10 px-4 border-2 border-dashed border-slate-200 rounded-2xl">
        <p className="text-slate-400 font-medium">No habits added yet.</p>
        <p className="text-sm text-slate-300">Start your journey by adding one above!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {habits.map((habit) => (
        <HabitItem 
          key={habit.id} 
          habit={habit} 
          onToggle={onToggle} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
};

export default HabitList;