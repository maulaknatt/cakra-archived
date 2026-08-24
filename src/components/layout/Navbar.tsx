import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { setCursorState, resetCursorState } from '../../hooks/useSmoothCursor';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'EVENTS', path: '/events' },
    { name: 'GALLERY', path: '/gallery' },
    { name: 'ABOUT', path: '/about' }
  ];

  const handleHoverLink = () => {
    setCursorState({ variant: 'hover-link', isHovered: true });
  };

  const handleLeaveLink = () => {
    resetCursorState();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[9000] transition-all duration-500 ${
        isScrolled
          ? 'glass-nav py-3.5 shadow-2xl'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          onMouseEnter={handleHoverLink}
          onMouseLeave={handleLeaveLink}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="h-9 w-9 rounded-lg bg-red-600 flex items-center justify-center text-white font-display font-extrabold text-xl tracking-tighter group-hover:scale-105 transition-transform shadow-lg shadow-red-600/30">
            C
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-xl tracking-widest text-white leading-none group-hover:text-red-500 transition-colors">
              CAKRA
            </span>
            <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-mono">
              Memory Wall
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 p-1.5 rounded-full backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onMouseEnter={handleHoverLink}
                onMouseLeave={handleLeaveLink}
                className={`relative px-5 py-2 rounded-full text-xs font-heading font-semibold tracking-widest transition-all cursor-pointer ${
                  isActive
                    ? 'text-white bg-red-600 shadow-md shadow-red-600/40'
                    : 'text-neutral-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action / Callout */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/events/17-agustus-2026"
            onMouseEnter={handleHoverLink}
            onMouseLeave={handleLeaveLink}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/20 border border-red-500/40 text-red-400 text-xs font-semibold uppercase tracking-wider hover:bg-red-600 hover:text-white transition-all cursor-pointer shadow-lg shadow-red-600/10"
          >
            <Sparkles size={14} />
            Event 17an
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-white bg-white/10 rounded-xl border border-white/10 cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-full bg-[#0B0B0B]/95 border-b border-white/10 p-6 backdrop-blur-2xl flex flex-col gap-4 animate-fade-in z-50">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-lg font-heading font-bold tracking-widest py-2 border-b border-white/5 ${
                location.pathname === link.path ? 'text-red-500' : 'text-neutral-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/events/17-agustus-2026"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 text-center py-3 rounded-xl bg-red-600 text-white font-bold text-sm tracking-wider uppercase"
          >
            Highlight Event 17an
          </Link>
        </div>
      )}
    </header>
  );
};
