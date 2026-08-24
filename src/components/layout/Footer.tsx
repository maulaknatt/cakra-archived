import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowUpRight, Camera, Calendar } from 'lucide-react';
import { setCursorState, resetCursorState } from '../../hooks/useSmoothCursor';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#070707] border-t border-white/10 pt-20 pb-12 overflow-hidden text-neutral-400">
      {/* Background Glow */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-red-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-red-600 flex items-center justify-center text-white font-display font-extrabold text-2xl shadow-lg shadow-red-600/30">
              C
            </div>
            <span className="font-display font-extrabold text-3xl tracking-widest text-white">
              CAKRA
            </span>
          </div>

          <p className="text-sm font-light leading-relaxed max-w-sm text-neutral-400">
            Digital memory wall & interactive photo experience untuk mengabadikan setiap momen, tawa, dan kebersamaan keluarga besar perkumpulan CAKRA.
          </p>

          <div className="flex items-center gap-4 pt-2">
            <span className="text-xs uppercase tracking-widest font-mono text-neutral-500">
              Dokumentasi Event 17 Agustus & Ramadan
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
            Navigasi Halaman
          </h4>
          <ul className="space-y-2.5 text-sm font-sans">
            {[
              { name: 'Memory Wall Utama', path: '/' },
              { name: 'Daftar Event & Dokumentasi', path: '/events' },
              { name: 'Galeri Foto Lengkap', path: '/gallery' },
              { name: 'Tentang Cakra', path: '/about' }
            ].map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  onMouseEnter={() => setCursorState({ variant: 'hover-link', isHovered: true })}
                  onMouseLeave={resetCursorState}
                  className="hover:text-red-400 transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  {link.name}
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Event Highlights */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
            Highlight Event
          </h4>
          <div className="space-y-3">
            <Link
              to="/events/17-agustus-2026"
              onMouseEnter={() => setCursorState({ variant: 'hover-link', isHovered: true })}
              onMouseLeave={resetCursorState}
              className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-red-500/50 flex items-center justify-between transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Calendar size={18} className="text-red-400" />
                <div>
                  <div className="font-bold text-sm text-white font-heading group-hover:text-red-400 transition-colors">
                    17 Agustus 2026
                  </div>
                  <div className="text-xs text-neutral-400">
                    Perayaan Hari Kemerdekaan RI ke-81
                  </div>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-neutral-400 group-hover:text-red-400 transition-colors" />
            </Link>

            <Link
              to="/gallery"
              onMouseEnter={() => setCursorState({ variant: 'hover-link', isHovered: true })}
              onMouseLeave={resetCursorState}
              className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-red-500/50 flex items-center justify-between transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Camera size={18} className="text-amber-400" />
                <div>
                  <div className="font-bold text-sm text-white font-heading group-hover:text-red-400 transition-colors">
                    Arsip Foto Lengkap
                  </div>
                  <div className="text-xs text-neutral-400">
                    Buka Lightbox Fullscreen
                  </div>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-neutral-400 group-hover:text-red-400 transition-colors" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
        <div>
          © 2026 PERKUMPULAN CAKRA. All rights reserved.
        </div>
        <div className="flex items-center gap-1">
          Dibuat dengan <Heart size={13} className="text-red-500 fill-red-500 mx-0.5" /> untuk mengabadikan memori.
        </div>
      </div>
    </footer>
  );
};
