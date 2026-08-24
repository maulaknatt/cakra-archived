import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Heart, Award } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section className="relative py-32 px-6 bg-[#080808] border-t border-white/5 overflow-hidden">
      {/* Subtle Background Art */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-red-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Section Label */}
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase font-mono text-red-400 tracking-widest">
            04 • THE STORY
          </span>
          <div className="h-[1px] w-12 bg-red-500/50" />
        </div>

        {/* Big Editorial Quote (Requirement 25) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <blockquote className="text-3xl sm:text-5xl md:text-6xl font-bold font-display text-white tracking-tight leading-[1.2]">
            "CAKRA bukan hanya sebuah perkumpulan.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-amber-300">
              Kami adalah kumpulan orang, cerita, tawa,
            </span>{' '}
            dan momen yang terus bertambah."
          </blockquote>

          <p className="text-base sm:text-xl font-light text-neutral-400 max-w-3xl leading-relaxed font-sans">
            Didirikan dari semangat kebersamaan dan rasa kekeluargaan yang erat, CAKRA hadir menjadi ruang bertumbuh, merayakan tradisi kemerdekaan, serta mengabadikan setiap kenangan indah dalam linimasa digital.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          {[
            {
              icon: Users,
              title: 'Komunitas Solid',
              desc: 'Ratusan pemuda dan warga aktif berkolaborasi dalam setiap ajang kegiatan.'
            },
            {
              icon: Heart,
              title: 'Kehangatan Berkelanjutan',
              desc: 'Setiap event 17an dan silaturahmi selalu dipenuhi tawa dan nostalgia.'
            },
            {
              icon: Shield,
              title: 'Menjaga Tradisi',
              desc: 'Melestarikan lomba tradisional, pawai obor, dan kebudayaan daerah.'
            },
            {
              icon: Award,
              title: 'Digital Archiving',
              desc: 'Arsip dokumentasi terstruktur untuk dikenang oleh generasi mendatang.'
            }
          ].map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-red-500/40 transition-all hover:-translate-y-1"
              >
                <div className="h-10 w-10 rounded-xl bg-red-600/20 text-red-400 flex items-center justify-center mb-4">
                  <IconComponent size={20} />
                </div>
                <h4 className="text-lg font-bold font-heading text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-xs font-sans text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
