export default function BlogCard({ post, size = 'medium', onClick, onReadArticle }) {
  const isLarge = size === 'large';
  const isSmall = size === 'small';

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (onReadArticle) {
      onReadArticle(post);
    }
  };

  return (
    <article 
      onClick={handleClick}
      className="group cursor-pointer flex flex-col h-full bg-transparent overflow-hidden"
    >
      {/* Card Image Container */}
      <div className={`overflow-hidden rounded-2xl bg-neutral-100 border border-neutral-200/20 aspect-[16/10] relative`}>
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {/* Absolute category tag for premium visual feel */}
        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-neutral-800 uppercase tracking-wide border border-white/20">
          {post.category}
        </span>
      </div>

      {/* Content */}
      <div className="pt-5 flex flex-col flex-grow">
        {/* Meta Info */}
        <div className="flex items-center gap-3 text-xs text-neutral-500 mb-2">
          <span>{post.date}</span>
          <span className="w-1 h-1 rounded-full bg-neutral-300"></span>
          <span>{post.readTime}</span>
        </div>

        {/* Title */}
        <h3 className={`font-serif font-bold text-neutral-900 group-hover:text-brand-purple transition-colors duration-200 ${
          isLarge ? 'text-2xl md:text-3xl mb-3 leading-tight' : isSmall ? 'text-lg md:text-xl mb-2 leading-snug' : 'text-xl md:text-2xl mb-3 leading-snug'
        }`}>
          {post.title}
        </h3>

        {/* Excerpt (not shown in small stacked cards) */}
        {!isSmall && (
          <p className="text-neutral-600 text-sm md:text-base line-clamp-3 leading-relaxed flex-grow">
            {post.excerpt}
          </p>
        )}

        {/* Read More link */}
        <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-neutral-900 group-hover:text-brand-purple transition-colors duration-200">
          <span>Read story</span>
          <svg className="w-3.5 h-3.5 transform transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </article>
  );
}
