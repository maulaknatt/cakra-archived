import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Filter } from 'lucide-react';
import { photosData } from '../../data/photos';
import type { PhotoCategory } from '../../types/photo';
import { PhotoLightbox } from '../gallery/PhotoLightbox';
import { setCursorState, resetCursorState } from '../../hooks/useSmoothCursor';

export const MemoriesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<PhotoCategory | 'all'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: { label: string; value: PhotoCategory | 'all' }[] = [
    { label: 'Semua Momen', value: 'all' },
    { label: '17 Agustus 2026', value: '17an' },
    { label: 'Ramadan', value: 'ramadan' },
    { label: 'Sumpah Pemuda', value: 'sumpah-pemuda' },
    { label: 'Kebersamaan', value: 'kebersamaan' }
  ];

  const filteredPhotos = selectedCategory === 'all'
    ? photosData
    : photosData.filter(p => p.category === selectedCategory);

  return (
    <section className="relative py-28 px-6 bg-[#0B0B0B] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase font-mono text-red-400 tracking-widest">
                01 • MEMORIES ARCHIVE
              </span>
              <div className="h-[1px] w-12 bg-red-500/50" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold font-display text-white">
              GALERI PILIHAN CAKRA
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <Filter size={14} className="text-neutral-500 mr-1 hidden sm:block" />
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                onMouseEnter={() => setCursorState({ variant: 'hover-link', isHovered: true })}
                onMouseLeave={resetCursorState}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                  selectedCategory === cat.value
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/40 scale-105'
                    : 'bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredPhotos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => setLightboxIndex(idx)}
              onMouseEnter={() => setCursorState({ text: 'VIEW', variant: 'hover-photo', isHovered: true })}
              onMouseLeave={resetCursorState}
              className="group relative rounded-xl overflow-hidden bg-neutral-900 border border-white/10 aspect-[4/3] cursor-pointer shadow-xl hover:border-red-500/50 hover:shadow-[0_15px_30px_rgba(225,29,72,0.25)] transition-all"
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                <span className="text-[10px] uppercase font-bold tracking-widest text-red-400">
                  {photo.event}
                </span>
                <h4 className="text-sm font-bold font-heading text-white truncate">
                  {photo.title}
                </h4>
                <div className="flex items-center gap-1.5 text-[10px] text-neutral-400 font-mono mt-1">
                  <Camera size={12} />
                  <span>{photo.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      <PhotoLightbox
        photos={filteredPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
};
