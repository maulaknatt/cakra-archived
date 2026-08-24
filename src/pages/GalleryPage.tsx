import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Camera, Sparkles, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { photosData } from '../data/photos';
import type { PhotoCategory } from '../types/photo';
import { PhotoLightbox } from '../components/gallery/PhotoLightbox';
import { setCursorState, resetCursorState } from '../hooks/useSmoothCursor';

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<PhotoCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: { label: string; value: PhotoCategory | 'all' }[] = [
    { label: 'Semua Momen', value: 'all' },
    { label: '17 Agustus 2026', value: '17an' },
    { label: 'Ramadan', value: 'ramadan' },
    { label: 'Sumpah Pemuda', value: 'sumpah-pemuda' },
    { label: 'Kebersamaan', value: 'kebersamaan' }
  ];

  const filteredPhotos = photosData.filter((photo) => {
    const matchesCategory = selectedCategory === 'all' || photo.category === selectedCategory;
    const matchesSearch =
      photo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      photo.event.toLowerCase().includes(searchQuery.toLowerCase()) ||
      photo.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#0B0B0B] bg-grain pt-32 pb-24 px-6 text-white">
      {/* Background Glow */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Header */}
        <div className="space-y-4">
          <Link
            to="/"
            onMouseEnter={() => setCursorState({ variant: 'hover-link', isHovered: true })}
            onMouseLeave={resetCursorState}
            className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-red-400 transition-colors uppercase tracking-widest cursor-pointer mb-2"
          >
            <ArrowLeft size={14} /> Kembali ke Home
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-red-400 tracking-widest uppercase mb-2">
                <Sparkles size={14} /> Full Photo Archive
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold font-display tracking-tight">
                GALERI FOTO CAKRA
              </h1>
            </div>
            <p className="text-sm text-neutral-400 max-w-md font-light">
              Kumpulan dokumentasi visual terlengkap kegiatan perkumpulan Cakra. Klik pada foto untuk membuka fullscreen viewer.
            </p>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <Filter size={16} className="text-neutral-400 mr-1 hidden sm:block" />
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                onMouseEnter={() => setCursorState({ variant: 'hover-link', isHovered: true })}
                onMouseLeave={resetCursorState}
                className={`px-4 py-2 rounded-xl text-xs font-heading font-semibold tracking-wider transition-all cursor-pointer ${
                  selectedCategory === cat.value
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/40'
                    : 'bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Cari foto, event, atau lokasi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-black/40 border border-white/10 text-xs font-sans text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>
        </div>

        {/* Photo Grid - Editorial Masonry Variation */}
        {filteredPhotos.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredPhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                onClick={() => setLightboxIndex(idx)}
                onMouseEnter={() => setCursorState({ text: 'VIEW', variant: 'hover-photo', isHovered: true })}
                onMouseLeave={resetCursorState}
                className="break-inside-avoid group relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 cursor-pointer shadow-2xl hover:border-red-500/60 hover:shadow-[0_20px_40px_rgba(225,29,72,0.25)] transition-all duration-300"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-red-400">
                    {photo.event}
                  </span>
                  <h3 className="text-base font-bold font-heading text-white">
                    {photo.title}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-neutral-400 font-sans mt-2">
                    <span>{photo.location}</span>
                    <span className="font-mono text-[10px]">{photo.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center space-y-4">
            <Camera size={48} className="mx-auto text-neutral-600" />
            <h3 className="text-xl font-bold font-heading text-neutral-400">
              Tidak ada foto ditemukan
            </h3>
            <p className="text-xs text-neutral-500">
              Coba gunakan kata kunci pencarian lain atau pilih kategori yang berbeda.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Viewer */}
      <PhotoLightbox
        photos={filteredPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};
