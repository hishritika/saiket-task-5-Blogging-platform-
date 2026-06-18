import { useState } from 'react';

// Selected high-quality presets matching our categories
const PRESET_IMAGES = [
  { name: 'Technology', url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800' },
  { name: 'Travel', url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=800' },
  { name: 'Lifestyle', url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800' },
  { name: 'Business', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800' },
  { name: 'Design', url: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800' }
];

export default function CreateBlog({ onSave, editingPost, onCancel }) {
  // Helper to determine initial image selection state
  const isCustomInitially = editingPost 
    ? !PRESET_IMAGES.some(p => p.url === editingPost.image) 
    : false;

  const [title, setTitle] = useState(editingPost?.title || '');
  const [excerpt, setExcerpt] = useState(editingPost?.excerpt || '');
  const [category, setCategory] = useState(editingPost?.category || 'Technology');
  const [readTime, setReadTime] = useState(editingPost ? parseInt(editingPost.readTime) || 5 : 5);
  const [image, setImage] = useState(editingPost?.image || PRESET_IMAGES[0].url);
  const [customImage, setCustomImage] = useState(isCustomInitially ? editingPost?.image || '' : '');
  const [content, setContent] = useState(editingPost?.content || '');
  const [isCustomImgSelected, setIsCustomImgSelected] = useState(isCustomInitially);

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalImage = isCustomImgSelected ? (customImage || PRESET_IMAGES[0].url) : image;
    
    const postData = {
      title,
      excerpt,
      category,
      readTime: `${readTime} min read`,
      image: finalImage,
      content,
      date: editingPost ? editingPost.date : new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric'
      })
    };

    onSave(postData);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 animate-fade-in">
      <div className="bg-white rounded-3xl border border-neutral-200/60 p-8 shadow-xl">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-100">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 font-serif">
              {editingPost ? 'Edit Blog Post' : 'Create a New Post'}
            </h2>
            <p className="text-neutral-500 text-sm mt-1">
              {editingPost ? 'Make adjustments to your existing content.' : 'Share your thoughts, experiences, and expertise with the world.'}
            </p>
          </div>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="text-neutral-400 hover:text-neutral-900 font-semibold text-sm transition-colors cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Post Title</label>
            <input
              type="text"
              required
              placeholder="e.g. The future of single-page applications..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-neutral-50 border border-neutral-200 focus:border-brand-purple rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all duration-200"
            />
          </div>

          {/* Grid of Category and Read Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category selection */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-200 focus:border-brand-purple rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all duration-200"
              >
                <option value="Technology">Technology</option>
                <option value="Travel">Travel</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Business">Business</option>
                <option value="Design">Design</option>
              </select>
            </div>

            {/* Read Time */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Reading Time (Minutes)</label>
              <input
                type="number"
                min="1"
                max="120"
                required
                value={readTime}
                onChange={(e) => setReadTime(Number(e.target.value))}
                className="w-full bg-neutral-50 border border-neutral-200 focus:border-brand-purple rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all duration-200"
              />
            </div>
          </div>

          {/* Excerpt */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Short Excerpt</label>
            <textarea
              required
              rows="2"
              placeholder="Provide a brief summary of the article..."
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full bg-neutral-50 border border-neutral-200 focus:border-brand-purple rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all duration-200 resize-none"
            />
          </div>

          {/* Featured Image Selector */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Featured Image</label>
            
            {/* Preset grid */}
            <div className="grid grid-cols-5 gap-3">
              {PRESET_IMAGES.map((preset) => (
                <button
                  type="button"
                  key={preset.name}
                  onClick={() => {
                    setImage(preset.url);
                    setIsCustomImgSelected(false);
                  }}
                  className={`relative h-16 rounded-xl overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                    !isCustomImgSelected && image === preset.url
                      ? 'border-brand-purple ring-2 ring-brand-purple/20 scale-[1.03]'
                      : 'border-transparent hover:border-neutral-300'
                  }`}
                >
                  <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-[10px] text-white font-bold tracking-wide">{preset.name}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Custom URL Option toggle */}
            <div className="mt-2 flex items-center gap-2">
              <input
                type="checkbox"
                id="customImageToggle"
                checked={isCustomImgSelected}
                onChange={(e) => setIsCustomImgSelected(e.target.checked)}
                className="w-4 h-4 rounded text-brand-purple focus:ring-brand-purple border-neutral-300 cursor-pointer"
              />
              <label htmlFor="customImageToggle" className="text-sm font-medium text-neutral-600 cursor-pointer">
                Use custom Unsplash or web image URL
              </label>
            </div>

            {isCustomImgSelected && (
              <input
                type="url"
                placeholder="https://images.unsplash.com/photo-..."
                value={customImage}
                onChange={(e) => setCustomImage(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-200 focus:border-brand-purple rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all duration-200"
              />
            )}
          </div>

          {/* Full content body */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Article Content</label>
            <textarea
              required
              rows="8"
              placeholder="Write your blog article content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full bg-neutral-50 border border-neutral-200 focus:border-brand-purple rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all duration-200 resize-y"
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-neutral-100">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="px-6 py-3 border border-neutral-200 hover:bg-neutral-50 text-neutral-700 font-semibold text-sm rounded-full transition-colors cursor-pointer"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="px-8 py-3 bg-neutral-900 hover:bg-brand-purple text-white font-semibold text-sm rounded-full shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              {editingPost ? 'Save Updates' : 'Publish Blog Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
