import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, Compass } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-50 px-4">
      {/* Energetic Adventure Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-slate-50 to-amber-50 opacity-90" />
      <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-amber-300 rounded-full mix-blend-multiply filter blur-[120px] opacity-30 animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-400 rounded-full mix-blend-multiply filter blur-[120px] opacity-20 animate-[pulse_4s_ease-in-out_infinite]" />
      
      <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mb-8 p-3.5 rounded-full bg-white/60 border-2 border-white backdrop-blur-md shadow-xl shadow-indigo-200/40"
        >
          <Compass size={36} className="text-indigo-600 animate-[spin_10s_linear_infinite]" fill="none" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900 text-amber-400 border border-slate-700 shadow-xl"
        >
          <Calendar size={18} />
          <span className="font-bold tracking-widest uppercase text-sm">May 1st • The Big Day</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 mb-6 tracking-tight leading-[1.1] uppercase"
        >
          Thekkady <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-amber-500">Squad Escape</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium"
        >
          An epic roadtrip through the dreamy mists of Kerala. 7 friends, loud music, mountain views, and absolute chaos!
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center bg-white/80 p-2 sm:p-3 rounded-2xl md:rounded-full border border-slate-200 shadow-xl shadow-slate-200/50 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2 text-slate-800 px-4 font-black tracking-wide">
            <MapPin size={22} className="text-indigo-600" />
            <span>7 Destinations</span>
          </div>
          <div className="hidden sm:block text-slate-300">|</div>
          <div className="flex items-center gap-2 text-slate-800 px-4 font-black tracking-wide">
            <Users size={22} className="text-amber-500" />
            <span>7 Legends</span>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce"
      >
        <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-3">Scroll into the wild</span>
        <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center p-1 bg-white/50 backdrop-blur-sm">
          <div className="w-1.5 h-2.5 bg-indigo-500 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
