export default function TopicFilters({ activeCategory, setActiveCategory, categories }) {

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-6 border-y border-neutral-200/50">
      {activeCategory ? (
        /* Active Category Header Mode */
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-in">
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setActiveCategory(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-brand-purple transition-colors duration-200 cursor-pointer self-start"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back to Blog</span>
            </button>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
              Topic: {activeCategory}
            </h2>
          </div>
          
          {/* Quick toggle other categories in active mode */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-neutral-400 mr-1 font-semibold uppercase tracking-wider">Other Topics:</span>
            {categories
              .filter((cat) => cat !== activeCategory)
              .map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-neutral-100 hover:bg-neutral-200/70 text-neutral-600 hover:text-neutral-900 transition-all duration-200 cursor-pointer"
                >
                  {category}
                </button>
              ))}
          </div>
        </div>
      ) : (
        /* Default Filters Row Mode */
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">
              Explore Topics
            </span>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                activeCategory === null
                  ? 'bg-neutral-900 text-white shadow-sm'
                  : 'bg-white/80 hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200/50'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-neutral-900 text-white shadow-sm'
                    : 'bg-white/80 hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
