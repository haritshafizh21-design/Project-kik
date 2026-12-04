

const MapelNav = ({ categories, activeCategory, onSelectCategory }) => {
  return (
    <div className="p-4 w-full">
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-[#102A71] text-white shadow-sm'
                  : 'bg-white text-[#102A71] border border-[#E5DEC9] hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MapelNav;