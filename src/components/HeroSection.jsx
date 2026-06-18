export default function HeroSection({ featuredPost, onReadArticle }) {

  if (!featuredPost) return null;

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-10 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column - Article Details */}
        <div className="lg:col-span-5 flex flex-col items-start space-y-6">
          <span className="inline-block px-3 py-1 bg-neutral-200/60 text-neutral-800 text-xs font-semibold uppercase tracking-wider rounded-full">
            THE BLOG
          </span>
          
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-neutral-900 tracking-tight">
            {featuredPost.title}
          </h1>
          
          <p className="text-neutral-600 text-base md:text-lg leading-relaxed">
            {featuredPost.excerpt}
          </p>

          <div className="flex items-center gap-4 text-sm text-neutral-500">
            <span>{featuredPost.date}</span>
            <span className="w-1 h-1 rounded-full bg-neutral-400"></span>
            <span>{featuredPost.readTime}</span>
          </div>

          <button
            onClick={() => onReadArticle(featuredPost)}
            className="group inline-flex items-center gap-2 px-6 py-3 border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white text-sm font-semibold rounded-full transition-all duration-300"
          >
            <span>Read article</span>
            <svg
              className="w-4 h-4 transform transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.0} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

        {/* Right Column - Premium Graphic Illustration */}
        <div className="lg:col-span-7 relative group">
          {/* Main Visual Container with Rounded Corners */}
          <div className="relative overflow-hidden rounded-3xl aspect-[16/10] bg-neutral-100 shadow-xl border border-neutral-200/30">
            {/* Background Image (Abstract Corporate Office / Benefits) */}
            <img
              src={featuredPost.image}
              alt="Flexible allowances illustration"
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-neutral-900/40 via-neutral-900/10 to-transparent" />

            {/* Glowing Accent Ring (Subtle) */}
            <div className="absolute inset-0 border border-white/10 rounded-3xl pointer-events-none" />
          </div>

          {/* Floating Allowance Graphic Card */}
          <div className="absolute -bottom-6 -left-4 md:-left-6 max-w-xs md:max-w-sm bg-white/85 backdrop-blur-xl border border-white/40 p-5 md:p-6 rounded-2xl shadow-2xl flex flex-col gap-3 md:gap-4 animate-bounce-slow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-xs md:text-sm font-semibold text-neutral-800">Allowances Active</span>
              </div>
              <span className="text-[10px] md:text-xs font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">LIVE</span>
            </div>
            
            <h4 className="font-serif text-lg md:text-xl font-bold text-neutral-900">
              Flexible allowances, made simple.
            </h4>

            {/* Micro allowance tags */}
            <div className="flex flex-wrap gap-1.5 md:gap-2">
              <span className="text-[10px] md:text-xs font-medium bg-neutral-100 text-neutral-700 px-2.5 py-1 rounded-full flex items-center gap-1 border border-neutral-200/50">
                <span>🥗</span> Food stipend
              </span>
              <span className="text-[10px] md:text-xs font-medium bg-neutral-100 text-neutral-700 px-2.5 py-1 rounded-full flex items-center gap-1 border border-neutral-200/50">
                <span>💪</span> Health & Gym
              </span>
              <span className="text-[10px] md:text-xs font-medium bg-neutral-100 text-neutral-700 px-2.5 py-1 rounded-full flex items-center gap-1 border border-neutral-200/50">
                <span>💻</span> Remote Work
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
