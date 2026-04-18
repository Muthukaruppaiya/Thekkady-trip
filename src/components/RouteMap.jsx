import React, { useRef, useState, useEffect } from 'react';
import { useAnimationFrame, motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Zap, Map as MapIcon } from 'lucide-react';

import boatImg from '../assets/BOATING.png';
import bodiMettuImg from '../assets/BODIMETTU.png';
import eleImg from '../assets/ELEPHANTJUNCTION.png';
import ramImg from '../assets/RAMAKKALMEDU.png';
import bodiImg from '../assets/bodi.png';
import kumilyImg from '../assets/kumily.png';
import odcImg from '../assets/odc.png';

const POPUP_DURATION = 5000;

// Vivid neon colors exactly like the reference
const MARKER_COLORS = ["#ef4444", "#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ec4899", "#14b8a6", "#f43f5e"];

const STOPS = [
  { id: 1, name: "ODDANCHATRAM", progress: 0.0, image: odcImg, color: MARKER_COLORS[0], yOffset: 16 },
  { id: 2, name: "KUMILY", progress: 0.15, image: kumilyImg, color: MARKER_COLORS[1], yOffset: -8 },
  { id: 3, name: "ELEPHANT JN.", progress: 0.28, image: eleImg, color: MARKER_COLORS[2], yOffset: 16 },
  { id: 4, name: "THEKKADY", progress: 0.42, image: boatImg, color: MARKER_COLORS[3], yOffset: -8 },
  { id: 5, name: "RAMAKKALMEDU", progress: 0.58, image: ramImg, color: MARKER_COLORS[4], yOffset: 16 },
  { id: 6, name: "BODIMETTU", progress: 0.72, image: bodiMettuImg, color: MARKER_COLORS[5], yOffset: -8 },
  { id: 7, name: "BODINAYAKANUR", progress: 0.85, image: bodiImg, color: MARKER_COLORS[6], yOffset: 16 },
  { id: 8, name: "RETURN BASE", progress: 1.0, image: odcImg, color: MARKER_COLORS[7], yOffset: -8 },
];

export default function RouteMap() {
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activePopup, setActivePopup] = useState(null);
  
  const pathRef = useRef(null);
  const bikeRef = useRef(null);
  const progress = useRef(0);
  const visitedStops = useRef(new Set());
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  useAnimationFrame((time, delta) => {
    if (!pathRef.current || !bikeRef.current || !isPlaying || activePopup) return;
    
    const baseDuration = 45000; 
    progress.current = (progress.current + (delta * speed) / baseDuration) % 1;
    
    let matchedStop = null;
    for (let i = 0; i < STOPS.length; i++) {
      const stop = STOPS[i];
      if (stop.progress > 0 && Math.abs(progress.current - stop.progress) < 0.003 && !visitedStops.current.has(stop.id)) {
        matchedStop = stop;
        break;
      }
    }

    if (matchedStop) {
      visitedStops.current.add(matchedStop.id);
      setActivePopup(matchedStop);
      timerRef.current = setTimeout(() => {
        setActivePopup(null);
      }, POPUP_DURATION);
      return; 
    }

    if (progress.current < 0.01) {
      visitedStops.current.clear();
    }
    
    const pathLength = pathRef.current.getTotalLength();
    const point = pathRef.current.getPointAtLength(progress.current * pathLength);
    
    // Rotate car along path
    const p1 = Math.max(0, progress.current - 0.001);
    const p2 = Math.min(1, progress.current + 0.001);
    const point1 = pathRef.current.getPointAtLength(p1 * pathLength);
    const point2 = pathRef.current.getPointAtLength(p2 * pathLength);
    const dx = point2.x - point1.x;
    const dy = point2.y - point1.y;
    let angle = (dx === 0 && dy === 0) ? 0 : Math.atan2(dy, dx) * (180 / Math.PI);

    bikeRef.current.setAttribute("transform", `translate(${point.x}, ${point.y}) rotate(${angle})`);
  });

  const [stopCoords, setStopCoords] = useState({});
  useEffect(() => {
    if (pathRef.current) {
      const pathLength = pathRef.current.getTotalLength();
      const coords = {};
      STOPS.forEach((stop) => {
        const point = pathRef.current.getPointAtLength(stop.progress * pathLength);
        coords[stop.id] = { x: point.x, y: point.y };
      });
      setStopCoords(coords);
    }
  }, []);

  return (
    <section className="py-12 md:py-24 bg-[#0a0f1c] relative w-full overflow-hidden border-y border-slate-800">
      
      {/* Immersive Dark Mode Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#0a0f1c] to-[#0a0f1c]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Header Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end mb-10 gap-6 relative z-30">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase flex items-center gap-3">
               Trip Radar <span className="w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
            </h2>
            <p className="text-slate-400 mt-2 font-medium tracking-wide">Tracking the squad through the mountains.</p>
          </div>
          
          <div className="flex items-center gap-2 bg-[#131b2f] p-2 rounded-2xl border border-slate-800 shadow-2xl">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className={`h-10 px-6 rounded-xl transition-all flex items-center justify-center font-bold tracking-wider uppercase text-sm ${isPlaying && !activePopup ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50 hover:bg-amber-500/30' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'}`}
            >
              {isPlaying && !activePopup ? <Pause size={16} className="mr-2" /> : <Play size={16} className="mr-2" />}
              {isPlaying && !activePopup ? 'Pause' : 'Resume'}
            </button>
            <div className="w-px h-6 bg-slate-700 mx-2"></div>
            {[1, 2, 4].map((s) => (
              <button 
                key={s}
                onClick={() => setSpeed(s)}
                className={`px-3 py-1.5 rounded-lg transition-all duration-300 text-xs font-bold ${
                  speed === s 
                  ? 'bg-blue-600 text-white shadow-[0_0_10px_rgba(37,99,235,0.5)]' 
                  : 'text-slate-400 hover:bg-slate-800'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>

        {/* Map Canvas - Perfectly scalable SVG no HTML text detaching */}
        <div className="relative w-full aspect-[4/3] md:aspect-video lg:aspect-[2.5/1]">
            <svg 
              viewBox="0 0 240 120" 
              className="w-full h-full relative z-10"
              preserveAspectRatio="xMidYMid meet"
              style={{ filter: "drop-shadow(0 0 20px rgba(0,0,0,0.5))" }}
            >
              
              {/* The Glowing Neon Path (Beautiful winding shape like reference) */}
              <path
                d="M 10 90 C 40 90, 40 30, 80 30 C 120 30, 110 90, 160 90 C 200 90, 200 30, 230 30"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: "drop-shadow(0 0 10px rgba(255,255,255,0.8))" }}
              />
              
              <path
                ref={pathRef}
                d="M 10 90 C 40 90, 40 30, 80 30 C 120 30, 110 90, 160 90 C 200 90, 200 30, 230 30"
                fill="none"
                stroke="transparent"
                strokeWidth="1"
              />

              {Object.keys(stopCoords).length > 0 && STOPS.map((stop) => {
                const coords = stopCoords[stop.id];
                if (!coords) return null;
                return (
                  <g key={stop.id} transform={`translate(${coords.x}, ${coords.y})`}>
                    {/* Ring Marker matching reference image */}
                    <circle r="4.5" fill="#0a0f1c" stroke={stop.color} strokeWidth="2" style={{ filter: `drop-shadow(0 0 4px ${stop.color})` }} />
                    <circle r="1.5" fill={stop.color} />
                    
                    {/* NATIVE SVG TEXT -> Will NEVER detach heavily. Sharp and completely responsive natively. */}
                    <text 
                      y={stop.yOffset} 
                      x="0"
                      textAnchor="middle" 
                      fill="#ffffff" 
                      className="text-[7px] font-black uppercase tracking-widest"
                      style={{ textShadow: "0px 2px 4px rgba(0,0,0,0.9)" }}
                    >
                      {stop.name}
                    </text>
                  </g>
                );
              })}

              {/* Dynamic Car Indicator tracking perfectly along the path */}
              <g ref={bikeRef} className="will-change-transform">
                {/* Glow ring */}
                <circle r="8" fill="rgba(255,255,255,0.1)" className="animate-ping" />
                {/* Car Vector */}
                <g transform="scale(1.5)">
                  <path d="M-2,-2.5 L 3,-3 L 3,3 L-2,2.5 Z" fill="#ffffff" />
                  <path d="M-1,-2 L 1.5,-2.5 L 1.5,2.5 L-1,2 Z" fill="#ef4444" />
                  <circle cx="2.5" cy="-2" r="0.8" fill="#fbd38d" />
                  <circle cx="2.5" cy="2" r="0.8" fill="#fbd38d" />
                </g>
              </g>

            </svg>

            {/* Cinematic Popup Overlay */}
            <AnimatePresence>
              {activePopup && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="absolute inset-0 flex items-center justify-center z-50 p-4 sm:p-8 bg-[#0a0f1c]/80 backdrop-blur-md pointer-events-auto"
                >
                  <div className="bg-[#131b2f] rounded-3xl p-5 md:p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-[0_0_50px_rgba(0,0,0,0.8)] border-2 border-slate-800 flex flex-col md:flex-row gap-6 relative">
                    
                    {/* Color-matched Progress Timer */}
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-900">
                      <motion.div 
                        className="h-full shadow-[0_0_10px_currentColor]" 
                        style={{ backgroundColor: activePopup.color, color: activePopup.color }}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: POPUP_DURATION / 1000, ease: "linear" }}
                      />
                    </div>
                    
                    {activePopup.image ? (
                      <div className="w-full md:w-1/2 h-56 md:h-72 bg-[#0a0f1c] rounded-2xl overflow-hidden relative border border-slate-800 shadow-inner shrink-0 group">
                        <img 
                          src={activePopup.image} 
                          alt={activePopup.name} 
                          className="w-full h-full object-cover transition-transform duration-[10000ms] group-hover:scale-125 opacity-90 group-hover:opacity-100" 
                        />
                      </div>
                    ) : (
                       <div className="w-full md:w-1/2 h-56 md:h-72 bg-[#0a0f1c] rounded-2xl border-2 border-dashed border-slate-700 flex items-center justify-center shrink-0">
                          <span className="text-slate-600 font-black uppercase tracking-widest text-sm">No Image</span>
                       </div>
                    )}

                    <div className="flex-1 flex flex-col justify-center min-h-min py-2">
                      <h3 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight uppercase" style={{ textShadow: `0 0 15px ${activePopup.color}50` }}>{activePopup.name}</h3>
                      <button 
                        onClick={() => {
                          clearTimeout(timerRef.current);
                          setActivePopup(null);
                        }}
                        className="mt-auto bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 px-6 rounded-xl transition-all w-full text-sm sm:text-base border border-slate-700 uppercase tracking-widest"
                      >
                        Skip Photo
                      </button>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
