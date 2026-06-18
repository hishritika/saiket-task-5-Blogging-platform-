import { useState } from 'react';
import BlogCard from './BlogCard';

const CATEGORY_INFOS = [
  {
    id: 'Technology',
    name: 'Technology',
    desc: 'Deep dives into engineering culture, serverless architectures, and modern web state systems.',
    cover: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600',
    color: 'from-blue-600/80 to-indigo-950/90'
  },
  {
    id: 'Travel',
    name: 'Travel',
    desc: 'Nomad hubs, adventure diaries, and tips on combining wanderlust with high-productivity careers.',
    cover: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600',
    color: 'from-emerald-600/80 to-teal-950/90'
  },
  {
    id: 'Lifestyle',
    name: 'Lifestyle',
    desc: 'Work-life balance, mental well-being, digital detoxes, and building healthy daily habits.',
    cover: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=600',
    color: 'from-amber-500/80 to-amber-950/90'
  },
  {
    id: 'Business',
    name: 'Business',
    desc: 'Startup funding lessons, remote-team management, legal compliances, and product-market fit.',
    cover: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600',
    color: 'from-purple-600/80 to-purple-950/90'
  },
  {
    id: 'Design',
    name: 'Design',
    desc: 'Visual storytelling guidelines, glassmorphism templates, UI kits, and typography systems.',
    cover: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=600',
    color: 'from-rose-500/80 to-rose-950/90'
  }
];

export default function CategoriesPage({ posts, onReadArticle }) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  const filteredPosts = posts.filter(post => post.category === selectedCategory);

  if (selectedCategory) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 animate-fade-in flex-1">
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-neutral-200/60">
          <div>
            <button
              onClick={() => setSelectedCategory(null)}
              className="group inline-flex items-center text-xs font-semibold text-neutral-500 hover:text-brand-purple uppercase tracking-wider mb-2 cursor-pointer transition-colors"
            >
              <svg
                className="w-4 h-4 mr-1 transform transition-transform group-hover:-translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Categories
            </button>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 font-serif">
              Topic: {selectedCategory}
            </h2>
            <p className="text-neutral-500 text-sm mt-1">
              Showing {filteredPosts.length} articles published in the {selectedCategory} category.
            </p>
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="bg-white border border-neutral-200/60 rounded-3xl p-12 text-center shadow-sm">
            <svg className="w-12 h-12 text-neutral-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-lg font-bold text-neutral-800 font-serif">No articles yet</h3>
            <p className="text-neutral-500 text-sm mt-1">
              Be the first to publish an article under "{selectedCategory}"!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} onClick={() => onReadArticle(post)} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 animate-fade-in flex-1">
      <div className="mb-10 pb-6 border-b border-neutral-200/60">
        <h2 className="text-3xl font-bold tracking-tight text-neutral-900 font-serif">
          Explore by Category
        </h2>
        <p className="text-neutral-500 text-sm mt-1">
          Browse through our curated collection of insights, experiences, and technical guides.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CATEGORY_INFOS.map((cat) => {
          const count = posts.filter(p => p.category === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="text-left bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md border border-neutral-200/60 group hover:scale-[1.01] transition-all duration-300 cursor-pointer flex flex-col h-full"
            >
              {/* Cover Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                <img
                  src={cat.cover}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Visual overlay tag */}
                <div className="absolute top-4 left-4">
                  <span className="bg-neutral-900/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {count} {count === 1 ? 'Article' : 'Articles'}
                  </span>
                </div>
              </div>

              {/* Text content area */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold tracking-tight font-serif text-neutral-900 mb-2 group-hover:text-brand-purple transition-colors">
                  {cat.name}
                </h3>
                <p className="text-neutral-500 text-xs leading-relaxed flex-grow">
                  {cat.desc}
                </p>

                {/* Explore arrow indicator */}
                <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-neutral-800 group-hover:text-brand-purple uppercase tracking-wider transition-colors">
                  <span>Explore topic</span>
                  <svg className="w-3.5 h-3.5 transform transition-transform group-hover:translate-x-1 duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

}
