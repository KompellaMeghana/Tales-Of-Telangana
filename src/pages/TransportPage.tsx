import React, { useState } from 'react';
import { DISTRICTS } from '../data';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightLeft, Car, Bus, Train, Clock, Map } from 'lucide-react';

const TransportPage = () => {
  const [from, setFrom] = useState('Hyderabad');
  const [to, setTo] = useState('Warangal');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState(false);

  const swapPlaces = () => {
    setFrom(to);
    setTo(from);
  };

  const calculateRoute = (e: React.FormEvent) => {
    e.preventDefault();
    if(from === to) return;
    
    setSearching(true);
    setResults(false);
    setTimeout(() => {
      setSearching(false);
      setResults(true);
    }, 1200);
  };

  // Mock calculation roughly based on standard distance
  const isMetro = from === 'Hyderabad' && to === 'Hyderabad';
  const distance = Math.floor(Math.random() * 150) + 50; // mock distance

  return (
    <div className="bg-dark-bg min-h-screen text-slate-100 pb-20 md:pb-8 pt-6 md:pt-12 px-4 flex justify-center animate-fade-in">
      <div className="w-full max-w-3xl">
        
        <div className="text-center mb-10 mt-8">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Journey Planner</h1>
          <p className="text-slate-400 text-lg">Find the best routes across Telangana districts seamlessly.</p>
        </div>

        {/* Route Engine Input */}
        <section className="glass rounded-3xl p-6 md:p-8 mb-8 shadow-[0_15px_50px_rgba(0,0,0,0.3)] border border-slate-700/50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-900 via-brand-500 to-brand-900"></div>
          
          <form onSubmit={calculateRoute} className="flex flex-col md:flex-row gap-4 items-center">
            
            <div className="w-full flex-1">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">From</label>
              <select 
                value={from}
                onChange={e => setFrom(e.target.value)}
                className="w-full bg-dark-card border border-white/10 text-white rounded-xl py-3 px-4 outline-none focus:border-brand-500 transition-colors shadow-inner"
              >
                {DISTRICTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>

            <button 
              type="button" 
              onClick={swapPlaces}
              className="mt-6 md:mt-6 bg-dark-card border border-white/10 p-3 rounded-full hover:bg-brand-500/20 hover:border-brand-500 hover:text-brand-400 transition-all group"
            >
              <ArrowRightLeft size={20} className="text-slate-400 group-hover:text-brand-400 transition-colors" />
            </button>

            <div className="w-full flex-1">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">To</label>
              <select 
                value={to}
                onChange={e => setTo(e.target.value)}
                className="w-full bg-dark-card border border-white/10 text-white rounded-xl py-3 px-4 outline-none focus:border-brand-500 transition-colors shadow-inner"
              >
                {DISTRICTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>

            <button 
              type="submit"
              disabled={from === to || searching}
              className="w-full md:w-auto mt-6 md:mt-6 btn-primary py-3 px-8 rounded-xl font-bold flex items-center justify-center disabled:opacity-50"
            >
              {searching ? 'Routing...' : 'Find Routes'}
            </button>
            
          </form>
          {from === to && <p className="text-red-400 text-sm mt-4 text-center">Please select different locations.</p>}
        </section>

        {/* Results */}
        <AnimatePresence mode="wait">
          {searching && (
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex justify-center p-12"
            >
              <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
            </motion.div>
          )}

          {results && !searching && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between px-2 mb-6">
                <h3 className="font-bold text-xl flex items-center"><Map className="mr-2 text-brand-500" /> Best Options</h3>
                <span className="text-slate-400 text-sm bg-dark-card px-3 py-1 rounded-full border border-white/5">Approx. {distance} km</span>
              </div>

              {/* Option 1: Car */}
              <div className="bg-dark-card border border-white/10 rounded-2xl p-6 hover:border-brand-500/50 hover:shadow-lg transition-all ease-in-out hover:scale-[1.02] cursor-pointer group flex items-center">
                <div className="bg-brand-500/20 p-4 rounded-full mr-6 text-brand-400 border border-brand-500/30 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                  <Car size={32} />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold mb-1 group-hover:text-brand-400 transition-colors">By Car / Cab</h4>
                  <div className="flex items-center space-x-4 text-sm text-slate-400">
                    <span className="flex items-center"><Clock size={14} className="mr-1" /> {Math.ceil(distance / 60)} hrs {distance % 60} mins</span>
                    <span>TSRTC Toll Route</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">₹{distance * 12}</p>
                  <p className="text-xs text-brand-400 font-bold uppercase tracking-wide">Fastest</p>
                </div>
              </div>

              {/* Option 2: Bus */}
              <div className="bg-dark-card border border-white/10 rounded-2xl p-6 hover:border-brand-500/50 hover:shadow-lg transition-all ease-in-out hover:scale-[1.02] cursor-pointer group flex items-center">
                <div className="bg-brand-900/30 p-4 rounded-full mr-6 text-brand-300 border border-brand-700/50 group-hover:bg-brand-900 group-hover:text-white transition-colors">
                  <Bus size={32} />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold mb-1 group-hover:text-brand-300 transition-colors">TSRTC Bus</h4>
                  <div className="flex items-center space-x-4 text-sm text-slate-400">
                    <span className="flex items-center"><Clock size={14} className="mr-1" /> {Math.ceil(distance / 45)} hrs {(distance % 45)} mins</span>
                    <span>Lahaari AC Sleeper / Express</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">₹{Math.floor(distance * 2.5)}</p>
                  <p className="text-xs text-brand-300 font-bold uppercase tracking-wide">Cheapest</p>
                </div>
              </div>

              {isMetro ? (
                /* Option 3: Metro (Conditional) */
                <div className="bg-dark-card border border-white/10 rounded-2xl p-6 hover:border-emerald-500/50 hover:shadow-lg transition-all ease-in-out hover:scale-[1.02] cursor-pointer group flex items-center">
                  <div className="bg-emerald-500/20 p-4 rounded-full mr-6 text-emerald-400 border border-emerald-500/30 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <Train size={32} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold mb-1 group-hover:text-emerald-400 transition-colors">Hyderabad Metro</h4>
                    <div className="flex items-center space-x-4 text-sm text-slate-400">
                      <span className="flex items-center"><Clock size={14} className="mr-1" /> 40 mins</span>
                      <span>Red / Blue Line</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">₹60</p>
                    <p className="text-xs text-emerald-400 font-bold uppercase tracking-wide">Eco-Friendly</p>
                  </div>
                </div>
              ) : (
                /* Option 3: Train */
                <div className="bg-dark-card border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 hover:shadow-lg transition-all ease-in-out hover:scale-[1.02] cursor-pointer group flex items-center">
                  <div className="bg-purple-500/20 p-4 rounded-full mr-6 text-purple-400 border border-purple-500/30 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                    <Train size={32} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold mb-1 group-hover:text-purple-400 transition-colors">Express Train</h4>
                    <div className="flex items-center space-x-4 text-sm text-slate-400">
                      <span className="flex items-center"><Clock size={14} className="mr-1" /> {Math.ceil(distance / 50)} hrs</span>
                      <span>Indian Railways (SCR)</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">₹{Math.floor(distance * 1.5)}</p>
                    <p className="text-xs text-purple-400 font-bold uppercase tracking-wide">Comfort</p>
                  </div>
                </div>
              )}

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default TransportPage;
