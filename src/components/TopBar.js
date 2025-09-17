import React, { useEffect, useState } from 'react';
import Logo from './Logo';

const TopBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);


  return (
    <header className={`sticky top-0 left-0 right-0 z-[100] transition-all duration-300 ${
      isScrolled ? 'bg-black/90 backdrop-blur-md shadow-[0_6px_20px_rgba(0,0,0,0.35)] border-b border-white/10' : 'bg-black/60 backdrop-blur-md border-b border-white/10'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center min-w-0 group cursor-pointer">
            <div className="transition-transform duration-200 group-hover:scale-105">
              <Logo size="small" className="w-12 h-12 drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)]" />
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center min-w-0">
            <div className="text-center select-none">
              <div className="text-white font-bold text-lg sm:text-xl tracking-wider leading-none whitespace-nowrap transition-colors duration-200 hover:text-white/90">
                DAVIES FILMXTREME
              </div>
              <div className="text-red-500 font-semibold text-[10px] sm:text-xs tracking-[0.35em] leading-none mt-1">
                DFX
              </div>
            </div>
          </div>

          <nav className="hidden sm:flex items-center min-w-0">
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'About', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Projects', href: '#projects' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'Contact', href: '#contact' },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[10px] sm:text-xs uppercase tracking-wide text-white/70 hover:text-white transition-colors duration-200 px-2 py-1 rounded hover:bg-white/10 border border-transparent hover:border-white/10"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </div>

    </header>
  );
};

export default TopBar;


