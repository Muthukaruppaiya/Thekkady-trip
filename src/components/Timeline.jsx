import React from 'react';
import { motion } from 'framer-motion';

const TIMELINE_DATA = [
  { time: "05:00 AM", title: "Squad Assembly", desc: "Start the journey early to beat the traffic. Everyone piles into the vehicle at Oddanchatram. Loud music starts here.", icon: "🔥" },
  { time: "07:30 AM", title: "Kumily Border Checkin", desc: "Crossing into the Kerala border via the lush, winding Ghat roads. First squad tea break!", icon: "☕" },
  { time: "08:30 AM", title: "Elephant Junction", desc: "Arrive at the forest edge. Elephant rides, feeding, and group photos to flood the Instagram.", icon: "🐘" },
  { time: "11:00 AM", title: "Thekkady Boating", desc: "A peaceful boat ride across the Periyar Lake. Time to chill and spot some wildlife.", icon: "🚤" },
  { time: "03:30 PM", title: "Ramakkalmedu", desc: "Visit the historic Kuravan Kurathi statues and try not to get blown away by the insane winds!", icon: "🌬️" },
  { time: "06:00 PM", title: "Bodimettu Sunset", desc: "Stop along the descent to capture breathtaking golden hour group photos across the mountains.", icon: "🌄" },
  { time: "07:30 PM", title: "Bodinayakanur Feast", desc: "Massive dinner stop in the Cardamom capital to rest and recharge.", icon: "🍽️" },
  { time: "10:30 PM", title: "Return to Base", desc: "Safe arrival back at Oddanchatram. Trip successful. Sleep mode activated.", icon: "🏁" },
];

export default function Timeline() {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900 via-slate-950 to-slate-950 opacity-40"></div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 uppercase tracking-tight">The Masterplan</h2>
          <p className="text-indigo-400 font-bold text-lg tracking-widest uppercase">Every hour of the adventure</p>
        </div>

        <div className="relative border-l-2 border-slate-700 md:mx-auto md:w-1">
          {TIMELINE_DATA.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`relative pl-8 md:pl-0 mb-16 md:w-1/2 ${
                index % 2 === 0 ? "md:-left-[1px] md:pr-12 md:text-right" : "md:left-1/2 md:pl-12"
              }`}
            >
              {/* Timeline Dot */}
              <div className={`absolute top-0 w-12 h-12 rounded-xl bg-slate-800 border-2 border-indigo-500 flex items-center justify-center text-xl z-10 shadow-[0_0_15px_rgba(99,102,241,0.4)] rotate-3 ${
                index % 2 === 0 ? "left-[-25px] md:right-[-24px] md:left-auto" : "left-[-25px]"
              }`}>
                {item.icon}
              </div>

              {/* Adventure Card */}
              <div className="bg-slate-900/80 border border-slate-700 backdrop-blur-xl rounded-2xl p-6 shadow-xl hover:bg-slate-900 hover:border-indigo-500/50 transition-all duration-300 group hover:-translate-y-1">
                <span className="inline-block px-3 py-1 bg-indigo-500/20 text-indigo-400 text-sm font-black tracking-widest rounded-md mb-4 border border-indigo-500/30">
                  {item.time}
                </span>
                <h3 className="text-xl md:text-2xl font-black text-white mb-2 group-hover:text-amber-400 transition-colors uppercase">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed font-medium">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
