import React from 'react'
import Hero from './components/Hero'
import RouteMap from './components/RouteMap'
import Timeline from './components/Timeline'

function App() {
  return (
    <div className="bg-slate-50 min-h-screen font-sans selection:bg-amber-400 selection:text-slate-900">
      <Hero />
      <RouteMap />
      <Timeline />
      
      <footer className="bg-slate-900 py-10 border-t border-slate-800 text-center relative overflow-hidden flex flex-col items-center gap-4">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#38bdf8_1px,_transparent_0)]" style={{ backgroundSize: '30px 30px' }}></div>
        <p className="text-slate-400 font-black tracking-[0.2em] uppercase text-xs md:text-sm relative z-10 flex items-center justify-center gap-2">
           Epic Journey • 7 Friends • Infinite Memories
        </p>
        <p className="text-slate-500 font-medium text-xs relative z-10">
          Developed by Muthu Karuppaiya
        </p>
      </footer>
    </div>
  )
}

export default App
