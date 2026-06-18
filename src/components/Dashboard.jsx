import { useState } from 'react';

export default function Dashboard({ posts, onEdit, onDelete, onCreateNew }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteClick = (id, title) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      onDelete(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 animate-fade-in flex-1">
      {/* Header and Stats */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-neutral-200/60">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 font-serif">
            Writer Dashboard
          </h2>
          <p className="text-neutral-500 text-sm mt-1">
            Manage your blog posts, publish updates, and edit or delete your existing content.
          </p>
        </div>
        <button
          onClick={onCreateNew}
          className="inline-flex items-center justify-center px-6 py-3 bg-neutral-900 hover:bg-brand-purple text-white text-sm font-semibold rounded-full shadow-sm hover:shadow transition-all duration-200 cursor-pointer shrink-0"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          New Post
        </button>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search posts by title or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-neutral-200 focus:border-brand-purple rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all duration-200"
          />
          <svg
            className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-neutral-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        
        <div className="text-xs font-semibold text-neutral-500 bg-neutral-100 border border-neutral-200 px-4 py-2.5 rounded-xl self-start md:self-auto">
          {posts.length} Total Articles &bull; {filteredPosts.length} Found
        </div>
      </div>

      {/* Grid / Table Area */}
      {filteredPosts.length === 0 ? (
        <div className="bg-white border border-neutral-200/60 rounded-3xl p-12 text-center shadow-sm">
          <svg className="w-12 h-12 text-neutral-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-lg font-bold text-neutral-800 font-serif">No posts found</h3>
          <p className="text-neutral-500 text-sm mt-1 max-w-sm mx-auto">
            We couldn't find any articles matching "{searchQuery}". Try adjusting your keywords or create a new post.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-neutral-200/60 rounded-3xl overflow-hidden shadow-sm">
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                  <th className="py-4 px-6">Article</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Date</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-sm text-neutral-700">
                {filteredPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-neutral-50/50 transition-colors">
                    {/* Article Details */}
                    <td className="py-4 px-6 flex items-center gap-4">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-16 h-10 rounded-lg object-cover bg-neutral-100 border border-neutral-200/30"
                      />
                      <div className="max-w-md">
                        <span className="font-semibold text-neutral-900 block truncate hover:text-brand-purple transition-colors">
                          {post.title}
                        </span>
                        <span className="text-neutral-400 text-xs mt-0.5 block">{post.readTime}</span>
                      </div>
                    </td>

                    {/* Category Badge */}
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-800 border border-neutral-200/20">
                        {post.category}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="py-4 px-6 text-neutral-500 text-xs">
                      {post.date}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right space-x-2 shrink-0">
                      <button
                        onClick={() => onEdit(post)}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-neutral-50 hover:bg-neutral-900 text-neutral-600 hover:text-white transition-all cursor-pointer"
                        title="Edit Post"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDeleteClick(post.id, post.title)}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-neutral-50 hover:bg-red-500 text-neutral-600 hover:text-white transition-all cursor-pointer"
                        title="Delete Post"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Grid/Card View */}
          <div className="block md:hidden divide-y divide-neutral-100">
            {filteredPosts.map((post) => (
              <div key={post.id} className="p-5 flex flex-col gap-3">
                <div className="flex gap-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-20 h-14 rounded-lg object-cover bg-neutral-100 border border-neutral-200/20"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="font-semibold text-neutral-900 text-sm block leading-snug">
                      {post.title}
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-neutral-400">{post.date}</span>
                      <span className="text-neutral-300">&bull;</span>
                      <span className="text-xs text-neutral-400">{post.readTime}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-2 pt-2 border-t border-neutral-50">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-neutral-100 text-neutral-800">
                    {post.category}
                  </span>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit(post)}
                      className="px-3 py-1.5 text-xs font-semibold bg-neutral-100 hover:bg-neutral-900 text-neutral-700 hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteClick(post.id, post.title)}
                      className="px-3 py-1.5 text-xs font-semibold bg-red-50 hover:bg-red-500 text-red-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
