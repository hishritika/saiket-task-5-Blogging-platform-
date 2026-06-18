import { useState, useEffect } from 'react';

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', name: 'Home' },
    { id: 'blogs', name: 'Blogs' },
    { id: 'categories', name: 'Categories' },
    { id: 'dashboard', name: 'Dashboard' },
    { id: 'about', name: 'About' },
    { id: 'contact', name: 'Contact' },
  ];

  const handleLinkClick = (id) => {
    setCurrentPage(id);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 left-0 w-full z-40 transition-all duration-300 px-4 md:px-8 lg:px-12 py-4">
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between bg-white/90 backdrop-blur-md border border-neutral-200/50 rounded-full px-6 py-3 transition-all duration-300 ${scrolled ? 'shadow-md scale-[0.98]' : 'shadow-sm'
          }`}
      >
        {/* Left Section: Logo */}
        <div className="flex-1 flex justify-start">
          <button
            onClick={() => handleLinkClick('home')}
            className="group flex items-center gap-3 cursor-pointer text-left focus:outline-none"
          >
            <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
              {/* Bottom Layer */}
              <div className="absolute inset-0 bg-brand-purple/20 rounded-lg transform -rotate-6 translate-y-1.5 translate-x-0.5 transition-transform duration-300 group-hover:rotate-0 group-hover:translate-y-0 group-hover:translate-x-0"></div>
              {/* Middle Layer */}
              <div className="absolute inset-0 bg-brand-purple/40 rounded-lg transform -rotate-3 translate-y-0.5 transition-transform duration-300 group-hover:rotate-0 group-hover:translate-y-0 group-hover:translate-x-0"></div>
              {/* Top Layer */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple to-indigo-500 rounded-lg shadow-md flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
              </div>
            </div>
            <span className="font-sans font-black text-xl tracking-tight text-neutral-900">
              Stack<span className="text-brand-purple font-medium">Stories</span>
            </span>
          </button>
        </div>

        {/* Middle Section: Centered Navigation Links */}
        <nav className="hidden md:flex items-center justify-center gap-6 lg:gap-8 flex-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`text-sm font-medium transition-colors duration-200 cursor-pointer py-1 ${currentPage === link.id
                  ? 'text-brand-purple border-b-2 border-brand-purple'
                  : 'text-neutral-600 hover:text-brand-purple'
                }`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Right Section: Create Post Button / Mobile Hamburger */}
        <div className="flex-1 flex justify-end items-center gap-4">
          <button
            onClick={() => handleLinkClick('create-blog')}
            className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 bg-neutral-900 hover:bg-brand-purple text-white text-sm font-semibold rounded-full shadow-sm hover:shadow transition-all duration-200 cursor-pointer ${currentPage === 'create-blog' ? 'bg-brand-purple' : ''
              }`}
          >
            Create Post
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-neutral-800 hover:text-brand-purple focus:outline-none p-1 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-neutral-100 p-6 mt-2 flex flex-col gap-4 animate-fade-in-down z-50">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`text-left text-base font-semibold py-2 border-b border-neutral-100 last:border-0 cursor-pointer ${currentPage === link.id ? 'text-brand-purple' : 'text-neutral-800 hover:text-brand-purple'
                }`}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => handleLinkClick('create-blog')}
            className="w-full mt-2 py-3 bg-neutral-900 hover:bg-brand-purple text-white text-center font-semibold rounded-xl transition-all duration-200 cursor-pointer"
          >
            Create Post
          </button>
        </div>
      )}
    </header>
  );
}
