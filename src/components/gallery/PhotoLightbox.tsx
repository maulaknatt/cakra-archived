import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Calendar, MapPin, Tag } from 'lucide-react';
import type { Photo } from '../../types/photo';
import { setCursorState, resetCursorState } from '../../hooks/useSmoothCursor';

interface PhotoLightboxProps {
  photos: Photo[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photos,
  currentIndex,
  onClose,
  onNavigate
}) => {
  const activePhoto = currentIndex !== null ? photos[currentIndex] : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, photos.length, onClose, onNavigate]);

  if (currentIndex === null || !activePhoto) return null;

  const currentNum = String(currentIndex + 1).padStart(2, '0');
  const totalNum = String(photos.length).padStart(2, '0');

  const handleClose = () => {
    resetCursorState();
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[99999] flex flex-col justify-between bg-[#F8F9FA]/95 backdrop-blur-2xl text-neutral-900 p-4 md:p-8 select-none bg-grain-light"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between z-10 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <span className="font-heading font-bold text-red-600 tracking-wider text-sm md:text-base font-mono">
              {currentNum} <span className="text-neutral-300">/</span> {totalNum}
            </span>
            <span className="h-4 w-[1px] bg-black/10 hidden md:block" />
            <span className="text-xs uppercase tracking-widest text-neutral-600 font-mono font-semibold hidden md:inline-block">
              {activePhoto.event}
            </span>
          </div>

          <button
            onClick={handleClose}
            onMouseEnter={() => setCursorState({ variant: 'hover-link', isHovered: true })}
            onMouseLeave={resetCursorState}
            aria-label="Close Lightbox"
            className="p-2.5 rounded-full bg-white hover:bg-neutral-100 border border-black/10 text-neutral-800 shadow-sm transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Center Content */}
        <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
          {/* Previous Button */}
          <button
            onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
            onMouseEnter={() => setCursorState({ variant: 'hover-link', isHovered: true })}
            onMouseLeave={resetCursorState}
            aria-label="Previous Photo"
            className="absolute left-2 md:left-6 z-20 p-3.5 rounded-full bg-white/90 hover:bg-red-600 hover:text-white border border-black/10 text-neutral-800 shadow-lg transition-all backdrop-blur-md transform hover:scale-110 cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Main Photo Display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-5xl max-h-[72vh] rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.12)] border border-black/10 bg-white group p-2"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="w-full h-full object-contain max-h-[70vh] rounded-xl select-none"
                loading="eager"
              />
            </motion.div>
          </AnimatePresence>

          {/* Next Button */}
          <button
            onClick={() => onNavigate((currentIndex + 1) % photos.length)}
            onMouseEnter={() => setCursorState({ variant: 'hover-link', isHovered: true })}
            onMouseLeave={resetCursorState}
            aria-label="Next Photo"
            className="absolute right-2 md:right-6 z-20 p-3.5 rounded-full bg-white/90 hover:bg-red-600 hover:text-white border border-black/10 text-neutral-800 shadow-lg transition-all backdrop-blur-md transform hover:scale-110 cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Bottom Details Bar */}
        <div className="z-10 w-full max-w-4xl mx-auto text-center space-y-2 pb-2">
          <h3 className="text-xl md:text-3xl font-bold font-heading text-neutral-900 tracking-tight">
            {activePhoto.title}
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs md:text-sm text-neutral-600 font-sans">
            <span className="flex items-center gap-1.5 text-red-600 font-semibold">
              <Tag size={14} />
              {activePhoto.event}
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Calendar size={14} className="text-neutral-500" />
              {activePhoto.date}
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <MapPin size={14} className="text-neutral-500" />
              {activePhoto.location}
            </span>
          </div>

          {activePhoto.description && (
            <p className="text-xs md:text-sm text-neutral-600 max-w-2xl mx-auto font-light leading-relaxed pt-1">
              {activePhoto.description}
            </p>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
