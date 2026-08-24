import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight, Sparkles, Clock, Users } from 'lucide-react';
import { eventsData } from '../data/events';
import { setCursorState, resetCursorState } from '../hooks/useSmoothCursor';

export const EventsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0B0B0B] bg-grain pt-32 pb-24 px-6 text-white">
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-red-400 tracking-widest uppercase mb-2">
            <Sparkles size={14} /> Documentation Index
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-display tracking-tight">
            AGENDA & PERAYAAN CAKRA
          </h1>
          <p className="text-base text-neutral-400 max-w-2xl font-light leading-relaxed">
            Arsip lengkap dokumentasi perayaan dan event yang telah sukses diselenggarakan oleh Perkumpulan Cakra.
          </p>
        </div>

        {/* Featured Event Hero Card (17 Agustus 2026) */}
        {eventsData[0] && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to={`/events/${eventsData[0].slug}`}
              onMouseEnter={() => setCursorState({ text: 'EXPLORE', variant: 'hover-photo', isHovered: true })}
              onMouseLeave={resetCursorState}
              className="group relative rounded-3xl overflow-hidden bg-neutral-900 border border-white/10 flex flex-col lg:flex-row shadow-2xl hover:border-red-500/60 transition-all duration-500 cursor-pointer"
            >
              <div className="lg:w-3/5 h-80 lg:h-[480px] relative overflow-hidden">
                <img
                  src={eventsData[0].coverImage}
                  alt={eventsData[0].title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-neutral-900 via-transparent to-transparent opacity-90" />
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-red-600 text-white font-bold text-xs uppercase tracking-widest shadow-lg">
                  HIGHLIGHT UTAMA
                </div>
              </div>

              <div className="lg:w-2/5 p-8 sm:p-12 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-400">
                    <span className="flex items-center gap-1.5 text-red-400 font-semibold">
                      <Calendar size={14} />
                      {eventsData[0].date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} />
                      {eventsData[0].location}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white group-hover:text-red-400 transition-colors">
                    {eventsData[0].title}
                  </h2>

                  <p className="text-sm font-sans text-neutral-300 font-light leading-relaxed">
                    {eventsData[0].description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-neutral-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Users size={14} className="text-red-400" />
                      {eventsData[0].stats?.participants}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} className="text-amber-400" />
                      {eventsData[0].stats?.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-bold text-white group-hover:text-red-400 transition-colors uppercase tracking-wider">
                    <span>Lihat Dokumentasi</span>
                    <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Other Events Grid */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold font-heading text-neutral-300">
            EVENT LAINNYA
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {eventsData.slice(1).map((event, idx) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Link
                  to={`/events/${event.slug}`}
                  onMouseEnter={() => setCursorState({ text: 'OPEN', variant: 'hover-photo', isHovered: true })}
                  onMouseLeave={resetCursorState}
                  className="group block relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 hover:border-red-500/50 transition-all p-6 space-y-4 cursor-pointer"
                >
                  <div className="h-52 rounded-xl overflow-hidden relative">
                    <img
                      src={event.coverImage}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] uppercase font-bold text-red-400">
                      {event.category}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-mono text-red-400 font-semibold">
                      {event.date}
                    </div>
                    <h4 className="text-xl font-bold font-heading text-white group-hover:text-red-400 transition-colors">
                      {event.title}
                    </h4>
                    <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs font-semibold text-neutral-300 group-hover:text-red-400">
                    <span>Buka Rincian Event</span>
                    <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
