import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() !== '') {
      setSubscribed(true);
      setEmail('');
    }
  };

  const categories = [
    'Technology',
    'Travel',
    'Lifestyle',
    'Business',
    'Design'
  ];

  const popularGuides = [
    'State Management Guide',
    'Building Design Systems',
    'Distributed Teams Operations',
    'Digital Nomad Hubs',
    'Modern Tailwind Styling'
  ];

  const companyLinks = [
    'About Us',
    'Dashboard',
    'Careers',
    'Press Kit',
    'Contact Support'
  ];

  const legalLinks = [
    'Privacy Policy',
    'Terms of Service',
    'Cookie Settings',
    'Sitemap'
  ];

  return (
    <footer className="bg-black text-neutral-400 text-xs py-16 px-6 md:px-8 lg:px-12 mt-auto border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-0 pb-12">
          {/* Brand Column (Col Span 3) */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-6 pr-6 lg:border-r lg:border-neutral-800/60 pb-8 lg:pb-0">
            <div className="flex flex-col gap-4">
              <a href="#" className="group flex items-center gap-3 text-xl font-bold tracking-tight text-white">
                <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                  {/* Bottom Layer */}
                  <div className="absolute inset-0 bg-white/10 rounded-lg transform -rotate-6 translate-y-1.5 translate-x-0.5 transition-transform duration-300 group-hover:rotate-0 group-hover:translate-y-0 group-hover:translate-x-0"></div>
                  {/* Middle Layer */}
                  <div className="absolute inset-0 bg-white/25 rounded-lg transform -rotate-3 translate-y-0.5 transition-transform duration-300 group-hover:rotate-0 group-hover:translate-y-0 group-hover:translate-x-0"></div>
                  {/* Top Layer */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white to-neutral-200 rounded-lg shadow-md flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
                    <svg className="w-4 h-4 text-neutral-900" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                    </svg>
                  </div>
                </div>
                <span className="font-sans font-black text-xl tracking-tight text-white">
                  Stack<span className="text-neutral-400 font-medium">Stories</span>
                </span>
              </a>
              <p className="text-neutral-500 leading-relaxed max-w-[240px]">
                Insights, guides, and stories on modern technology, design thinking, entrepreneurship, and product systems.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-4 lg:mt-0">
              <a href="#" className="text-neutral-500 hover:text-white transition-colors duration-200" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="#" className="text-neutral-500 hover:text-white transition-colors duration-200" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="#" className="text-neutral-500 hover:text-white transition-colors duration-200" aria-label="Twitter/X">
                <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Categories Column (Col Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-4 lg:pl-8 lg:border-r lg:border-neutral-800/60 pb-8 lg:pb-0">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Categories</h4>
            <ul className="flex flex-col gap-2.5">
              {categories.map((category) => (
                <li key={category}>
                  <a href="#" className="hover:text-white transition-colors duration-200">{category}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Guides Column (Col Span 3) */}
          <div className="lg:col-span-3 flex flex-col gap-4 lg:pl-8 lg:border-r lg:border-neutral-800/60 pb-8 lg:pb-0">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Popular Guides</h4>
            <ul className="flex flex-col gap-2.5">
              {popularGuides.map((guide) => (
                <li key={guide}>
                  <a href="#" className="hover:text-white transition-colors duration-200">{guide}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column (Col Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-4 lg:pl-8 lg:border-r lg:border-neutral-800/60 pb-8 lg:pb-0">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white transition-colors duration-200">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column (Col Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-4 lg:pl-8 pb-8 lg:pb-0">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Newsletter</h4>
            <p className="text-neutral-500 leading-relaxed">
              Get the latest insights and updates delivered weekly.
            </p>
            {subscribed ? (
              <div className="p-3 bg-neutral-900 rounded-lg text-emerald-400 font-medium text-center">
                Thanks for subscribing! &bull;
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-neutral-900 border border-neutral-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all duration-200"
                />
                <button
                  type="submit"
                  className="bg-white hover:bg-brand-purple text-neutral-900 hover:text-white font-semibold py-2 px-3 rounded-lg transition-all duration-200 cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-neutral-800/70 w-full mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between gap-6 items-center">
          {/* Left copyright and long disclaimer */}
          <div className="flex flex-col gap-2 text-center md:text-left">
            <p className="text-neutral-500 font-medium">
              &copy; {new Date().getFullYear()} StackStories. All rights reserved.
            </p>
            <p className="text-neutral-600">
              Sharing ideas, insights, and designs to empower tech builders worldwide.
            </p>
          </div>

          {/* Right legal links */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-neutral-500 font-medium shrink-0">
            {legalLinks.map((link, idx) => (
              <React.Fragment key={link}>
                <a href="#" className="hover:text-white transition-colors duration-200">{link}</a>
                {idx < legalLinks.length - 1 && <span className="text-neutral-800">&bull;</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
