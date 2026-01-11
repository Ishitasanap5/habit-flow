import React from 'react';

const ProgressBar = ({ progress }) => {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-end mb-2">
        <span className="text-sm font-semibold text-slate-700">Daily Completion</span>
        <span className="text-sm font-bold text-indigo-600">{progress}%</span>
      </div>
      
      {/* The Progress Track */}
      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
        {/* The Progress Fill */}
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700 ease-out rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {progress === 100 && (
        <p className="text-xs text-green-600 font-medium mt-2 animate-bounce">
          🎉 All habits completed for today!
        </p>
      )}
    </div>
  );
};

export default ProgressBar;