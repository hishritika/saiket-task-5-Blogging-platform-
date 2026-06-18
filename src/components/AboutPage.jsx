export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 animate-fade-in flex-1">
      {/* Hero Banner */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-purple bg-brand-purple/10 px-3 py-1.5 rounded-full">
          About Our Platform
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 font-serif mt-4 mb-6 leading-tight">
          Writing the rules of modern digital experiences
        </h2>
        <p className="text-neutral-500 text-lg leading-relaxed">
          Welcome to StackStories, a premium publishing space designed for developers, digital nomads, visual designers, and startup builders. We curate high-fidelity stories, guides, and engineering updates.
        </p>
      </div>

      {/* Grid of Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white border border-neutral-200/60 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-brand-purple/15 flex items-center justify-center text-brand-purple mb-6">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-neutral-900 font-serif mb-3">Our Mission</h3>
          <p className="text-neutral-500 text-sm leading-relaxed">
            To provide a clutter-free, visual publishing format that elevates ideas. We believe premium typography and responsive layouts are key to reading engagement.
          </p>
        </div>

        <div className="bg-white border border-neutral-200/60 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-brand-purple/15 flex items-center justify-center text-brand-purple mb-6">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-neutral-900 font-serif mb-3">The Technology</h3>
          <p className="text-neutral-500 text-sm leading-relaxed">
            Built as a React Single Page Application utilizing Vite, Tailwind CSS v4, and custom design tokens for rapid rendering and smooth interactive transitions.
          </p>
        </div>

        <div className="bg-white border border-neutral-200/60 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-brand-purple/15 flex items-center justify-center text-brand-purple mb-6">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-neutral-900 font-serif mb-3">Community First</h3>
          <p className="text-neutral-500 text-sm leading-relaxed">
            A tool for writers to quickly draft, edit, and categorize their columns. Syncing with categories helps readers browse relevant articles instantly.
          </p>
        </div>
      </div>

      {/* Core Tech details card */}
      <div className="bg-neutral-900 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-lg">
        <div className="max-w-xl">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight font-serif mb-4">
            Designed for reading. Built for creators.
          </h3>
          <p className="text-neutral-400 text-sm leading-relaxed">
            Our asymmetrical article grid and category filtering represent a dedicated study of modern media spaces. We have customized the navigation hyperlinks to ensure writers have a clean dashboard to manage their draft lifecycle.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:gap-8 w-full md:w-auto shrink-0">
          <div className="border-l-2 border-brand-purple pl-4">
            <span className="text-3xl font-bold font-serif block">10+</span>
            <span className="text-xs text-neutral-400 font-medium">Mock Stories</span>
          </div>
          <div className="border-l-2 border-brand-purple pl-4">
            <span className="text-3xl font-bold font-serif block">5</span>
            <span className="text-xs text-neutral-400 font-medium">Core Categories</span>
          </div>
        </div>
      </div>
    </div>
  );
}
