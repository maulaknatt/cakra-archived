import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Flag, Flame, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { setCursorState, resetCursorState } from '../hooks/useSmoothCursor';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0B0B0B] bg-grain pt-32 pb-24 px-6 text-white">
      {/* Background Flares */}
      <div className="absolute top-20 left-1/3 w-96 h-96 bg-red-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-20 relative z-10">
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

          <div className="flex items-center gap-2 text-xs font-mono text-red-400 tracking-widest uppercase mb-2">
            <Sparkles size={14} /> About CAKRA Organization
          </div>

          <h1 className="text-4xl sm:text-7xl font-extrabold font-display tracking-tight text-white leading-none">
            TENTANG CAKRA
          </h1>

          <p className="text-lg sm:text-2xl font-light font-sans text-neutral-300 max-w-3xl leading-relaxed">
            Wadah kreasi, kebersamaan, dan perayaan momen indah generasi muda perkumpulan Cakra.
          </p>
        </div>

        {/* Hero Narrative Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="p-8 sm:p-14 rounded-3xl bg-neutral-900/60 border border-white/10 space-y-8 backdrop-blur-md shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 text-neutral-800 pointer-events-none select-none font-display font-extrabold text-9xl opacity-30">
            CAKRA
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold font-heading text-white max-w-2xl leading-tight">
            "Merangkai Setiap Detik Cerita Menjadi Kenangan Abadi"
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-neutral-300 font-sans text-sm sm:text-base leading-relaxed font-light">
            <p>
              CAKRA berawal dari perkumpulan pemuda desa yang memiliki visi menyatukan ide, gagasan, dan energi positif bagi lingkungan sekitar. Melalui berbagai kegiatan seperti perayaan Hari Kemerdekaan 17 Agustus, bakti sosial Ramadan, hingga peringatan Sumpah Pemuda, Cakra telah bertransformasi menjadi komunitas yang kokoh.
            </p>
            <p>
              Website digital memory wall ini dirancang secara khusus untuk mengabadikan momen-momen emas dokumentasi foto, sehingga seluruh anggota dan warga dapat terus mengingat kehangatan perayaan dari waktu ke waktu.
            </p>
          </div>
        </motion.div>

        {/* Core Pillars Grid */}
        <div className="space-y-8">
          <h2 className="text-2xl font-bold font-heading text-white border-b border-white/10 pb-4">
            Nilai & Pilar Utama
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Flag,
                title: 'Semangat Kemerdekaan',
                desc: 'Menjaga marwah perayaan 17 Agustus dengan kegiatan kreatif, lomba seru, dan panggung kebudayaan.'
              },
              {
                icon: Heart,
                title: 'Kekeluargaan & Empati',
                desc: 'Saling merangkul tanpa sekat, mengadakan aksi sosial, dan merayakan keberagaman bersama.'
              },
              {
                icon: Flame,
                title: 'Jiwa Muda Innovatif',
                desc: 'Menghadirkan pengalaman digital modern seperti Interactive Floating Memory Wall ini.'
              }
            ].map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-red-500/40 transition-all space-y-4"
                >
                  <div className="h-12 w-12 rounded-xl bg-red-600/20 text-red-400 flex items-center justify-center">
                    <IconComp size={24} />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Impact Numbers */}
        <div className="p-8 rounded-2xl bg-red-950/20 border border-red-900/30 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-4xl font-extrabold font-display text-red-500">10+</div>
            <div className="text-xs text-neutral-400 font-mono mt-1">Tahun Perjalanan</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold font-display text-white">350+</div>
            <div className="text-xs text-neutral-400 font-mono mt-1">Anggota & Warga</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold font-display text-red-500">48+</div>
            <div className="text-xs text-neutral-400 font-mono mt-1">Agenda Sukses</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold font-display text-white">1000+</div>
            <div className="text-xs text-neutral-400 font-mono mt-1">Momen Foto Tersimpan</div>
          </div>
        </div>
      </div>
    </div>
  );
};
