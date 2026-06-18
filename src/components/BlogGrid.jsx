import { useState } from 'react';
import BlogCard from './BlogCard';

export default function BlogGrid({ posts, searchVal, setSearchVal, onReadArticle }) {
  const [prevPosts, setPrevPosts] = useState(posts);
  const [visibleCount, setVisibleCount] = useState(6);

  // Reset pagination count immediately during render when posts change
  if (posts !== prevPosts) {
    setPrevPosts(posts);
    setVisibleCount(6);
  }


  // Safe search value checking
  const isFiltered = searchVal ? searchVal.trim() !== '' : false;
  
  // Slice posts according to current pagination count
  const visiblePosts = posts.slice(0, visibleCount);
  const showAsymmetric = visiblePosts.length >= 3 && !isFiltered;

  // Segment posts for the asymmetric layout
  const asymmetricRow = visiblePosts.slice(0, 3);
  const twoColRow = visiblePosts.slice(3, 5);
  const remainingRows = visiblePosts.slice(5);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-12">
      {/* Section Header with Title and Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
          Latest stories
        </h2>

        {/* Search Bar */}
        <div className="relative w-full md:max-w-xs">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="What are you looking for?"
            value={searchVal || ''}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full bg-white/70 backdrop-blur-sm border border-neutral-300/80 rounded-full py-2.5 pl-11 pr-5 text-sm placeholder-neutral-400 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all duration-200"
          />
          {searchVal && (
            <button
              onClick={() => setSearchVal('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral-400 hover:text-neutral-600 focus:outline-none"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Grid Layouts */}
      {visiblePosts.length === 0 ? (
        <div className="text-center py-20 bg-white/40 border border-dashed border-neutral-300 rounded-3xl">
          <svg className="w-12 h-12 mx-auto text-neutral-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p className="text-neutral-500 font-medium">No stories found matching your search.</p>
          <button
            onClick={() => setSearchVal('')}
            className="mt-4 px-4 py-2 bg-neutral-900 text-white rounded-full text-xs font-semibold hover:bg-brand-purple transition-colors duration-200"
          >
            Clear Search
          </button>
        </div>
      ) : showAsymmetric ? (
        /* Kota's Asymmetric Design Layout */
        <div className="space-y-16">
          {/* Row 1: Asymmetric (Left large, Right stacked) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Large Card */}
            <div className="lg:col-span-7">
              {asymmetricRow[0] && (
                <BlogCard post={asymmetricRow[0]} size="large" onReadArticle={onReadArticle} />
              )}
            </div>
            {/* Right Stacked Cards */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:gap-0">
              {asymmetricRow[1] && (
                <div className="pb-4 lg:pb-6 lg:border-b lg:border-neutral-200/50">
                  <BlogCard post={asymmetricRow[1]} size="small" onReadArticle={onReadArticle} />
                </div>
              )}
              {asymmetricRow[2] && (
                <div className="pt-4 lg:pt-6">
                  <BlogCard post={asymmetricRow[2]} size="small" onReadArticle={onReadArticle} />
                </div>
              )}
            </div>
          </div>

          {/* Row 2: 2 Equal Columns */}
          {twoColRow.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pt-8 border-t border-neutral-200/30">
              {twoColRow.map((post) => (
                <BlogCard key={post.id} post={post} size="medium" onReadArticle={onReadArticle} />
              ))}
            </div>
          )}

          {/* Row 3+: 3 Equal Columns */}
          {remainingRows.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 pt-8 border-t border-neutral-200/30">
              {remainingRows.map((post) => (
                <BlogCard key={post.id} post={post} size="medium" onReadArticle={onReadArticle} />
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Fallback Clean 3-Column Grid for Filtered / Category States */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {visiblePosts.map((post) => (
            <BlogCard key={post.id} post={post} size="medium" onReadArticle={onReadArticle} />
          ))}
        </div>
      )}

      {/* Load More Button */}
      {posts.length > visibleCount && (
        <div className="flex justify-center mt-16">
          <button
            onClick={handleLoadMore}
            className="group inline-flex items-center gap-2 px-6 py-3 border border-neutral-300 hover:border-neutral-900 bg-white hover:bg-neutral-900 text-neutral-800 hover:text-white text-sm font-semibold rounded-full shadow-sm hover:shadow transition-all duration-300 cursor-pointer"
          >
            <span>Load more</span>
            <svg className="w-4 h-4 transform transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}

