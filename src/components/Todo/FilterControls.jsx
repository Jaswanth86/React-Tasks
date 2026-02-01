const FilterControls = ({ currentFilter, onFilterChange }) => {
  const filters = ['all', 'active', 'completed'];

  return (
    <div className="flex gap-2 flex-wrap">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-4 py-2 rounded-lg font-medium text-sm capitalize transition-all ${
            currentFilter === filter
              ? 'bg-slate-800 text-white shadow-md scale-105'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default FilterControls;