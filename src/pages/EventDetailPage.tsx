import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, MapPin, Users, Clock, Camera, Sparkles } from 'lucide-react';
import { eventsData } from '../data/events';
import { photosData } from '../data/photos';
import { PhotoLightbox } from '../components/gallery/PhotoLightbox';
import { setCursorState, resetCursorState } from '../hooks/useSmoothCursor';

export const EventDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const event = eventsData.find((e) => e.slug === slug) || eventsData[0];
  const eventPhotos = photosData.filter((p) => p.eventSlug === event.slug);

  if (!event) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex flex-col items-center justify-center text-white">
        <h2 className="text-2xl font-bold font-heading">Event tidak ditemukan</h2>
        <button
          onClick={() => navigate('/events')}
          className="mt-4 px-6 py-2 rounded-full bg-red-600 text-xs uppercase font-bold"
        >
          Kembali ke daftar event
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0B] bg-grain pt-28 pb-24 text-white">
      {/* Hero Banner */}
      <div className="relative w-full h-[60vh] max-h-[600px] overflow-hidden">
        <img
          src={event.coverImage}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/60 to-transparent" />
        
        {/* Top Floating Controls */}
        <div className="absolute top-8 left-6 z-20">
          <Link
            to="/events"
            onMouseEnter={() => setCursorState({ variant: 'hover-link', isHovered: true })}
            onMouseLeave={resetCursorState}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono text-white hover:text-red-400 transition-colors uppercase tracking-widest cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to Events
          </Link>
        </div>

        {/* Hero Title Overlay */}
        <div className="absolute bottom-8 left-0 right-0 max-w-7xl mx-auto px-6 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-600/30 border border-red-500/40 text-red-400 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
            <Sparkles size={13} /> {event.category}
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold font-display text-white tracking-tight">
            {event.title}
          </h1>

          <p className="text-base sm:text-xl font-sans text-neutral-300 font-light max-w-3xl">
            {event.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-mono text-neutral-300">
            <span className="flex items-center gap-1.5 text-red-400 font-semibold">
              <Calendar size={15} />
              {event.date}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={15} />
              {event.location}
            </span>
            {event.stats?.participants && (
              <span className="flex items-center gap-1.5">
                <Users size={15} />
                {event.stats.participants}
              </span>
            )}
            {event.stats?.duration && (
              <span className="flex items-center gap-1.5">
                <Clock size={15} />
                {event.stats.duration}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-6 pt-12 space-y-20">
        {/* Full Story Article & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Story Narrative */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-2xl font-bold font-heading text-white border-b border-white/10 pb-4">
              Cerita & Kilas Balik Kegiatan
            </h2>

            <div className="prose prose-invert max-w-none text-neutral-300 font-sans leading-relaxed text-sm sm:text-base space-y-4 font-light">
              {event.fullStory.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Activity Timeline */}
          {event.timeline && event.timeline.length > 0 && (
            <div className="lg:col-span-4 p-6 rounded-3xl bg-white/5 border border-white/10 space-y-6">
              <h3 className="text-lg font-bold font-heading text-white flex items-center gap-2">
                <Clock size={18} className="text-red-400" />
                Linimasa Rangkaian Acara
              </h3>

              <div className="relative border-l-2 border-red-500/30 pl-4 space-y-6">
                {event.timeline.map((item, idx) => (
                  <div key={idx} className="relative space-y-1">
                    <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-red-500 ring-4 ring-[#0B0B0B]" />
                    <span className="text-[10px] font-mono text-red-400 font-semibold uppercase">
                      {item.time}
                    </span>
                    <h4 className="text-sm font-bold font-heading text-white">
                      {item.activity}
                    </h4>
                    <p className="text-xs text-neutral-400 font-light">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dedicated Event Photo Gallery */}
        <div className="space-y-8 border-t border-white/10 pt-16">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-red-400 tracking-widest uppercase">
                <Camera size={14} /> Dokumen Visual
              </div>
              <h3 className="text-3xl font-bold font-display text-white">
                DOKUMENTASI FOTO EVENT
              </h3>
            </div>

            <span className="text-xs font-mono text-neutral-400">
              {eventPhotos.length} Foto Tersedia
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {eventPhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onClick={() => setLightboxIndex(idx)}
                onMouseEnter={() => setCursorState({ text: 'VIEW', variant: 'hover-photo', isHovered: true })}
                onMouseLeave={resetCursorState}
                className="group relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 aspect-[4/3] cursor-pointer shadow-xl hover:border-red-500/60 transition-all duration-300"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                  <h4 className="text-xs font-bold font-heading text-white truncate">
                    {photo.title}
                  </h4>
                  <span className="text-[10px] text-neutral-400 font-mono">
                    {photo.location}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Viewer */}
      <PhotoLightbox
        photos={eventPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};
