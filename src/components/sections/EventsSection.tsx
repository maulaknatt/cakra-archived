import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { eventsData } from '../../data/events';
import { setCursorState, resetCursorState } from '../../hooks/useSmoothCursor';

export const EventsSection: React.FC = () => {
  return (
    <section className="relative py-28 px-6 bg-[#0B0B0B] border-t border-white/5 overflow-hidden">
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto space-y-4 mb-16">
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase font-mono text-red-400 tracking-widest">
            02 • OUR MOMENTS
          </span>
          <div className="h-[1px] w-12 bg-red-500/50" />
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="text-4xl sm:text-6xl font-extrabold font-display text-white tracking-tight leading-tight">
            DOKUMENTASI <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-amber-400">
              KEGIATAN UTAMA
            </span>
          </h2>
          <p className="text-neutral-400 font-sans max-w-md text-sm sm:text-base leading-relaxed font-light">
            Setiap perayaan adalah jejak langkah kebersamaan. Dari semarak 17 Agustus hingga kehangatan malam kebersamaan.
          </p>
        </div>
      </div>

      {/* Event Cards Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {eventsData.map((event, idx) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
          >
            <Link
              to={`/events/${event.slug}`}
              onMouseEnter={() => setCursorState({ text: 'OPEN', variant: 'hover-photo', isHovered: true })}
              onMouseLeave={resetCursorState}
              className="group block relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 hover:border-red-500/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(225,29,72,0.2)]"
            >
              {/* Image Banner */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={event.coverImage}
                  alt={event.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] uppercase font-bold tracking-widest text-red-400">
                  {event.category}
                </div>
              </div>

              {/* Event Content */}
              <div className="p-6 space-y-4 relative">
                <div className="flex items-center gap-4 text-xs font-mono text-neutral-400">
                  <span className="flex items-center gap-1.5 text-red-400 font-semibold">
                    <Calendar size={13} />
                    {event.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} />
                    {event.location}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-white group-hover:text-red-400 transition-colors">
                  {event.title}
                </h3>

                <p className="text-xs font-sans text-neutral-400 line-clamp-2 leading-relaxed font-light">
                  {event.description}
                </p>

                {/* Footer Action */}
                <div className="pt-2 flex items-center justify-between border-t border-white/5 text-xs font-semibold text-white group-hover:text-red-400 transition-colors">
                  <span className="flex items-center gap-1.5">
                    <Sparkles size={14} className="text-amber-400" />
                    Lihat Galeri & Cerita
                  </span>
                  <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
