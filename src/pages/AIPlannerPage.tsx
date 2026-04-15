import React, { useState } from 'react';
import { Sparkles, Calendar, Navigation2, CheckCircle2 } from 'lucide-react';
import { DISTRICTS, PLACES, generateLocalItinerary } from '../data';
import { Link } from 'react-router-dom';

const AIPlannerPage = () => {
  const [loading, setLoading] = useState(false);
  const [showPlan, setShowPlan] = useState(false);

  // Form State
  const [days, setDays] = useState(3);
  const [district, setDistrict] = useState('Multi-District (Auto)');
  const [interests, setInterests] = useState<string[]>(['Heritage']);
  const [budget, setBudget] = useState<string>('medium');
  const [budgetAmount, setBudgetAmount] = useState<number>(5000);

  // Output State
  type ItineraryDay = { day: number; places: { time: string; place: (typeof PLACES)[0] }[] };
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);

  const toggleInterest = (interest: string) => {
    setInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleBudgetPreset = (b: string) => {
    setBudget(b);
    if (b === 'low') setBudgetAmount(2000);
    else if (b === 'medium') setBudgetAmount(5000);
    else if (b === 'high') setBudgetAmount(15000);
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate AI "thinking" with a short delay
    setTimeout(() => {
      const districtFilter = district === 'Multi-District (Auto)' ? '' : district;
      const result = generateLocalItinerary(districtFilter, days, interests, budgetAmount);
      setItinerary(result);
      setLoading(false);
      setShowPlan(true);
    }, 1800);
  };

  return (
    <div className="animate-fade-in pb-24 md:pb-8 w-full max-w-screen-xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <span className="inline-block px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-widest mb-4">AI-Powered</span>
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-brand-300 to-brand-600">
          AI Itinerary Planner
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Tell us what you love, and our AI will instantly craft the perfect Telangana journey tailored just for you.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">

        {/* ── Input Form ───────────────────────────────────────────── */}
        <div className="w-full lg:w-1/3">
          <form onSubmit={handleGenerate} className="glass rounded-2xl p-6 space-y-6 lg:sticky lg:top-24 border border-slate-700/50">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Primary District</label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-dark-bg border border-dark-border text-white text-sm rounded-lg py-3 px-4 outline-none focus:border-brand-500"
              >
                <option>Multi-District (Auto)</option>
                {DISTRICTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Trip Duration</label>
                <div className="flex items-center glass rounded-lg p-2 border border-dark-border">
                  <Calendar className="ml-2 text-brand-400 shrink-0" size={18} />
                  <input
                    type="number" min="1" max="7" value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="w-full bg-transparent border-none text-white px-2 outline-none text-sm"
                  />
                  <span className="text-slate-400 mr-2 text-xs">Days</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Trip Budget</label>
                <div className="flex items-center glass rounded-lg p-2 border border-dark-border">
                  <span className="ml-2 text-brand-400 font-bold shrink-0 text-sm">₹</span>
                  <input
                    type="number" step="500" min="500" value={budgetAmount}
                    onChange={(e) => setBudgetAmount(Number(e.target.value))}
                    className="w-full bg-transparent border-none text-white px-2 outline-none text-sm font-medium"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Budget Level</label>
              <div className="grid grid-cols-3 gap-2">
                {['low', 'medium', 'high'].map(b => (
                  <button type="button" key={b} onClick={() => handleBudgetPreset(b)}
                    className={`py-2 rounded-lg text-[10px] font-black uppercase transition-all ${budget === b ? 'bg-brand-600 text-white scale-105 shadow-lg shadow-brand-500/20' : 'bg-dark-bg border border-dark-border text-slate-400 hover:border-brand-500/50'}`}
                  >
                    {b === 'low' ? 'Budget' : b === 'medium' ? 'Standard' : 'Premium'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Interests (Select multiple)</label>
              <div className="flex flex-wrap gap-2">
                {['Temples', 'Heritage', 'Nature', 'Food', 'Festivals', 'Market'].map(interest => (
                  <label key={interest} className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer border transition-colors ${interests.includes(interest) ? 'bg-brand-500/20 border-brand-500 text-brand-400' : 'bg-dark-bg border-dark-border text-slate-300 hover:border-brand-500/50'}`}>
                    <input type="checkbox" className="hidden" checked={interests.includes(interest)} onChange={() => toggleInterest(interest)} />
                    <span className="text-sm font-medium">{interest}</span>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full btn-primary py-4 font-bold text-lg flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(34,197,94,0.4)]">
              {loading ? <span className="animate-pulse">Crafting your plan...</span> : <><Sparkles size={20} /> Generate Itinerary</>}
            </button>
          </form>
        </div>

        {/* ── Output Area ──────────────────────────────────────────── */}
        <div className="w-full lg:w-2/3">
          {!showPlan && !loading && (
            <div className="h-full min-h-[400px] glass rounded-2xl flex flex-col items-center justify-center text-center p-8 border-dashed border-2 border-slate-700">
              <Navigation2 size={64} className="text-slate-600 mb-4" />
              <h3 className="text-2xl font-bold text-slate-400 mb-2">Your Itinerary Canvas</h3>
              <p className="text-slate-500 max-w-sm">Select your district, duration, and interests on the left to reveal a realistic, AI-driven journey.</p>
            </div>
          )}

          {loading && (
            <div className="h-full min-h-[400px] glass rounded-2xl flex flex-col items-center justify-center text-center p-8">
              <Sparkles size={64} className="text-brand-500 animate-bounce mb-6 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)]" />
              <h3 className="text-2xl font-display font-bold text-white mb-2">AI is analyzing...</h3>
              <p className="text-slate-400">Scoring destinations by interest match, rating & popularity.</p>
              <div className="mt-6 flex gap-2">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-2 rounded-full bg-brand-500 animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
            </div>
          )}

          {showPlan && (
            <div className="glass rounded-2xl p-6 md:p-8 animate-fade-in border border-slate-700/50">
              <div className="flex flex-col sm:flex-row justify-between sm:items-start mb-8 pb-6 border-b border-dark-border gap-4">
                <div>
                  <h2 className="text-3xl font-display font-bold mb-2">
                    {itinerary.length}-Day {district !== 'Multi-District (Auto)' ? district : 'Telangana'} Journey
                  </h2>
                  {itinerary.length < days && district !== 'Multi-District (Auto)' && (
                    <span className="inline-block px-3 py-1 mb-3 rounded bg-amber-500/20 border border-amber-500/50 text-amber-400 text-xs font-bold leading-tight max-w-md">
                      ⚠️ Shortened (No fallback): Your selected district only has enough verified destinations to fill a {itinerary.length}-day trip.
                    </span>
                  )}
                  <p className="text-slate-400 flex flex-wrap items-center gap-2 text-sm">
                    <CheckCircle2 size={16} className="text-brand-500" />
                    Optimized for: <span className="text-brand-400 font-semibold">{interests.join(', ')}</span>
                  </p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => { setShowPlan(false); setItinerary([]); }} className="btn-secondary text-sm px-4">Reset</button>
                  <Link to="/explore" className="btn-secondary text-sm px-4">Explore All</Link>
                </div>
              </div>

              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-brand-300 before:via-brand-600 before:to-brand-900">
                {itinerary.map((dayPlan) => (
                  <div key={dayPlan.day} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-dark-bg bg-brand-500 text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 text-sm">
                      D{dayPlan.day}
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-5 rounded-xl shadow-xl border border-slate-700/50 hover:border-brand-500/20 transition-colors">
                      {dayPlan.places.map((slot, i) => {
                        const timeColors = ['text-brand-400', 'text-brand-300', 'text-brand-200'];
                        return (
                          <div key={slot.place.id} className={`${i > 0 ? 'mt-4 pt-4 border-t border-dark-border/50' : ''}`}>
                            <div className="flex items-center justify-between mb-2">
                              <h4 className={`font-bold ${timeColors[i]}`}>{slot.time}</h4>
                              <span className="text-xs font-semibold text-slate-400 bg-dark-bg px-2 py-1 rounded">
                                {i === 0 ? '9:00 AM' : i === 1 ? '1:30 PM' : '5:30 PM'}
                              </span>
                            </div>
                            <Link to={`/place/${slot.place.id}`} className="bg-dark-card/50 rounded-lg p-3 flex gap-3 mt-2 hover:bg-slate-800 transition-colors group/card">
                              <img
                                src={slot.place.image} alt={slot.place.name}
                                className="w-16 h-16 rounded-md object-cover hidden sm:block shrink-0"
                                onError={e => (e.currentTarget.src = 'https://images.unsplash.com/photo-1583309219338-a582f1db9a77?auto=format&fit=crop&q=80&w=100')}
                              />
                              <div>
                                <h5 className="font-bold text-white uppercase tracking-tight text-sm group-hover/card:text-brand-400 transition-colors">{slot.place.name}</h5>
                                <span className="text-[10px] text-brand-400 font-bold tracking-wider uppercase mb-1 block">{slot.place.category} · {slot.place.district}</span>
                                <p className="text-xs text-slate-300 line-clamp-2">{slot.place.description}</p>
                              </div>
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIPlannerPage;
