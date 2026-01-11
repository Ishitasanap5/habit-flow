const StatsCard = ({ title, value, icon }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition-hover hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
            {title}
          </p>
          <p className="text-3xl font-bold text-slate-900 mt-1">
            {value}
          </p>
        </div>
        <div className="h-12 w-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
          {/* You can pass an SVG icon here later */}
          <span className="text-2xl">✨</span>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;