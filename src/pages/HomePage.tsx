import React, { useState, useEffect } from 'react';
import { Search, MapPin, Star, TrendingUp, Compass, Map as MapIcon, Landmark, Utensils, CalendarDays, Zap, X, Heart } from 'lucide-react';
import { PLACES, DISTRICTS } from '../data';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser } from '../contexts';

// ─── Quick Trip Modal ──────────────────────────────────────────────────────
const QuickTripModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const mockPlan = PLACES.filter(p => p.district === 'Hyderabad').slice(0, 3);
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg glass rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10 ring-1 ring-brand-500/20"
          >
            <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors text-slate-300">
              <X size={20} />
            </button>
            <h2 className="text-2xl font-bold font-display mb-2 text-white flex items-center"><Zap className="text-brand-400 mr-2" /> 1-Day Quick Trip</h2>
            <p className="text-slate-400 text-sm mb-6">Popular spots in Hyderabad. Head to the Planner for a personalized itinerary.</p>
            <div className="space-y-4">
              {mockPlan.map((place, i) => (
                <div key={i} className="flex items-center gap-4 glass-card p-4 rounded-xl border border-slate-700/50 hover:border-brand-500/30 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-brand-500/20 border border-brand-500/30 text-brand-400 flex items-center justify-center font-bold text-sm shrink-0">{i + 1}</div>
                  <img src={place.image} alt={place.name} className="w-14 h-14 rounded-lg object-cover shrink-0" onError={e => (e.currentTarget.src = 'https://images.unsplash.com/photo-1583309219338-a582f1db9a77?auto=format&fit=crop&q=80&w=400')} />
                  <div>
                    <h4 className="font-bold text-white text-sm">{place.name}</h4>
                    <p className="text-xs text-brand-400 mt-0.5 uppercase tracking-wider font-bold">{place.category}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link to="/planner" className="w-full btn-primary block text-center font-bold text-lg py-3" onClick={onClose}>Customize Full Plan →</Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// ─── Home Page ─────────────────────────────────────────────────────────────
const HomePage = () => {
  const navigate = useNavigate();
  const { userState, toggleBookmark } = useUser();
  const [lastViewedCat, setLastViewedCat] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  const heroSlides = [
    { image: 'https://upload.wikimedia.org/wikipedia/commons/7/71/Charminar_Hyderabad_1.jpg', name: 'Charminar, Hyderabad' },
    { image: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Ramappa_Temple_%28Human_Scale%29.jpg', name: 'Ramappa Temple, Warangal' },
    { image: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Golconda_Fort_005.jpg', name: 'Golconda Fort, Hyderabad' },
    { image: 'https://upload.wikimedia.org/wikipedia/commons/c/ce/Chowmahalla_Palace_01.jpg', name: 'Chowmahalla Palace, Hyderabad' },
    { image: 'https://upload.wikimedia.org/wikipedia/commons/d/de/HussainSagar_Moon_Rise.jpg', name: 'Hussain Sagar Lake, Hyderabad' },
  ];

  useEffect(() => {
    const memory = localStorage.getItem('lastViewedCategory');
    if (memory) setLastViewedCat(memory);

    const interval = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const popularPlaces = PLACES.filter(p => p.isPopular).slice(0, 6);
  const recommendedPlaces = lastViewedCat
    ? PLACES.filter(p => p.category === lastViewedCat)
    : PLACES.slice(0, 6);

  const allDistricts = DISTRICTS.map(district => {
    const districtPlaces = PLACES.filter(p => p.district === district);
    return {
      name: district,
      count: districtPlaces.length,
      image: districtPlaces.length > 0 ? districtPlaces[0].image : 'https://images.unsplash.com/photo-1583309219338-a582f1db9a77?auto=format&fit=crop&q=80&w=600'
    };
  }).sort((a, b) => b.count - a.count);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) navigate(`/explore?q=${encodeURIComponent(searchTerm)}`);
  };

  const suggestions = searchTerm.trim().length >= 2
    ? PLACES.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 6)
    : [];

  return (
    <div className="animate-fade-in pb-24 md:pb-8">

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-dark-bg">
          <AnimatePresence>
            {heroSlides.length > 0 && (
              <motion.img
                key={currentHeroIndex}
                src={heroSlides[currentHeroIndex].image}
                alt={heroSlides[currentHeroIndex].name}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/60 via-dark-bg/30 to-dark-bg" />
          
          {heroSlides.length > 0 && (
             <div className="absolute bottom-6 right-6 text-right z-20 text-white/60 text-xs font-medium tracking-wide drop-shadow-md">
               📍 {heroSlides[currentHeroIndex].name}
             </div>
          )}
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-brand-400 font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Explore the Heart of India</span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4 tracking-tight leading-tight drop-shadow-2xl">
              Tales of<br />
              <span className="text-brand-400" style={{ WebkitTextStroke: '0px', textShadow: '0 0 40px rgba(205,184,133,0.6)' }}>Telangana</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed">
              33 districts. 1000 years of history. Your AI-powered guide to temples, heritage, waterfalls & culture.
            </p>

            {/* Search with suggestions */}
            <div className="max-w-xl mx-auto mb-6 relative">
              <form onSubmit={handleSearch} className="flex gap-3">
                <div className="flex-1 glass rounded-full px-5 py-4 flex items-center gap-3 border border-white/20 focus-within:border-brand-400 transition-colors">
                  <Search size={20} className="text-slate-400 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search temples, forts, nature..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    onBlur={() => setTimeout(() => setSearchTerm(prev => prev), 150)}
                    className="w-full bg-transparent border-none outline-none text-white placeholder-slate-400"
                    autoComplete="off"
                  />
                  {searchTerm && (
                    <button type="button" onClick={() => setSearchTerm('')} className="text-slate-400 hover:text-white transition-colors shrink-0">
                      <X size={16} />
                    </button>
                  )}
                </div>
                <button type="submit" className="btn-primary px-6 rounded-full font-bold">Search</button>
              </form>

              {/* Suggestions Dropdown */}
              <AnimatePresence>
                {suggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 right-14 mt-2 glass rounded-2xl border border-white/10 shadow-2xl overflow-hidden z-50"
                  >
                    {suggestions.map((place) => (
                      <button
                        key={place.id}
                        onMouseDown={() => navigate(`/place/${place.id}`)}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors text-left border-b border-white/5 last:border-0"
                      >
                        <img
                          src={place.image}
                          alt={place.name}
                          className="w-10 h-10 rounded-lg object-cover shrink-0"
                          onError={e => (e.currentTarget.src = 'https://images.unsplash.com/photo-1583309219338-a582f1db9a77?auto=format&fit=crop&q=80&w=100')}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-white font-semibold text-sm truncate">{place.name}</p>
                          <p className="text-slate-400 text-xs">{place.district} · {place.category}</p>
                        </div>
                        <span className="text-yellow-400 text-xs font-bold shrink-0">★ {place.rating}</span>
                      </button>
                    ))}
                    <button
                      onMouseDown={handleSearch as any}
                      className="w-full px-4 py-3 text-brand-400 text-sm font-semibold hover:bg-white/5 transition-colors text-center"
                    >
                      See all results for "{searchTerm}" →
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex gap-4 justify-center mb-10">
              <Link to="/explore" className="btn-primary px-8 py-3 font-bold flex items-center gap-2">
                <Compass size={18} /> Explore Now
              </Link>
              <Link to="/planner" className="btn-secondary px-8 py-3 font-bold flex items-center gap-2">
                <CalendarDays size={18} /> Plan Trip
              </Link>
            </div>

            {/* Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
              className="w-full max-w-2xl mx-auto"
            >
              <div className="glass rounded-2xl border border-white/10 px-4 py-4 flex items-center justify-around">
                {[
                  { value: '33', label: 'Districts' },
                  { value: '40+', label: 'Destinations' },
                  { value: '6', label: 'Categories' },
                  { value: '1000+', label: 'Yrs History' },
                ].map((s, i) => (
                  <>
                    {i > 0 && <div key={`div-${i}`} className="w-px h-8 bg-white/10" />}
                    <div key={s.label} className="text-center px-4">
                      <p className="text-xl font-bold font-display text-brand-400 leading-tight">{s.value}</p>
                      <p className="text-[11px] text-slate-400 font-medium mt-0.5 whitespace-nowrap">{s.label}</p>
                    </div>
                  </>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-screen-xl mx-auto px-4">

        {/* ── Category Shortcuts ─────────────────────────────────────── */}
        <section className="py-10">
          <div className="flex gap-3 justify-center flex-wrap">
            {[
              { cat: 'All', icon: '🌍', path: '/explore' },
              { cat: 'Temples', icon: '🛕', path: '/explore?cat=Temples' },
              { cat: 'Heritage', icon: '🏰', path: '/explore?cat=Heritage' },
              { cat: 'Nature', icon: '🌿', path: '/explore?cat=Nature' },
              { cat: 'Food', icon: '🍛', path: '/explore?cat=Food' },
              { cat: 'Festivals', icon: '🎪', path: '/explore?cat=Festivals' },
              { cat: 'Market', icon: '🛍️', path: '/explore?cat=Market' },
            ].map(item => (
              <Link
                key={item.cat}
                to={item.path}
                className="flex flex-col items-center shrink-0 glass-card px-5 py-4 rounded-2xl border border-slate-700/50 hover:border-brand-500/50 hover:-translate-y-1 transition-all group"
                onClick={() => item.cat !== 'All' && localStorage.setItem('lastViewedCategory', item.cat)}
              >
                <span className="text-2xl mb-1">{item.icon}</span>
                <span className="text-xs font-bold text-slate-300 group-hover:text-brand-400 transition-colors whitespace-nowrap">{item.cat}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Popular Destinations ───────────────────────────────────── */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-display font-bold flex items-center gap-2"><TrendingUp className="text-brand-500" size={28} /> Trending Now</h2>
              <p className="text-slate-400 text-sm mt-1">Most-visited destinations across Telangana</p>
            </div>
            <Link to="/explore" className="btn-secondary text-sm px-5">View All →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularPlaces.map((place, i) => {
              const isBookmarked = userState.bookmarkedPlaces.includes(place.id);
              return (
                <motion.div
                  key={place.id}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card group overflow-hidden flex flex-col cursor-pointer hover:shadow-[0_10px_30px_rgba(255,255,255,0.06)] hover:-translate-y-1 transition-all duration-300"
                >
                  <Link to={`/place/${place.id}`} className="relative h-48 overflow-hidden block" onClick={() => localStorage.setItem('lastViewedCategory', place.category)}>
                    <img
                      src={place.image} alt={place.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={e => (e.currentTarget.src = 'https://images.unsplash.com/photo-1583309219338-a582f1db9a77?auto=format&fit=crop&q=80&w=800')}
                    />
                    <div className="absolute top-3 right-3 bg-dark-bg/80 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1 border border-white/10 text-xs">
                      <Star className="text-yellow-400 fill-yellow-400" size={10} />
                      <span className="font-bold">{place.rating}</span>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-brand-600 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider">
                      {place.category}
                    </div>
                  </Link>
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="flex items-start justify-between mb-2">
                      <Link to={`/place/${place.id}`}>
                        <h3 className="text-xl font-bold font-display group-hover:text-brand-400 transition-colors">{place.name}</h3>
                      </Link>
                      <button onClick={() => toggleBookmark(place.id)} className="p-1.5 rounded-full hover:bg-white/10 transition-colors shrink-0 ml-2">
                        <Heart size={16} className={`transition-colors ${isBookmarked ? 'fill-red-400 text-red-400' : 'text-slate-400'}`} />
                      </button>
                    </div>
                    <div className="flex items-center text-slate-400 text-sm mb-3">
                      <MapPin size={14} className="mr-1 text-brand-500" /> {place.district}
                    </div>
                    <p className="text-slate-300 line-clamp-2 text-sm flex-grow mb-4">{place.description}</p>
                    <div className="mt-auto border-t border-slate-700/50 pt-3 flex justify-between items-center text-sm">
                      <span className="text-white font-bold">{place.entryFee}</span>
                      <Link to={`/place/${place.id}`} className="text-brand-400 font-semibold group-hover:translate-x-1 transition-transform">Explore →</Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ── Explore Districts ──────────────────────────────────────── */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-display font-bold flex items-center gap-2"><Map className="text-brand-500" size={28} /> Explore Districts</h2>
              <p className="text-slate-400 text-sm mt-1">All 33 districts of Telangana await you</p>
            </div>
          </div>
          <div className="flex overflow-x-auto gap-4 pb-4 snap-x" style={{ scrollbarWidth: 'none' }}>
            {allDistricts.map((d, i) => (
              <motion.div key={d.name} className="shrink-0 w-40 md:w-56 snap-start" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
                <Link
                  to={`/explore?district=${encodeURIComponent(d.name)}`}
                  className="group relative h-36 rounded-2xl overflow-hidden block border border-slate-700/50 hover:border-brand-500/50 hover:-translate-y-1 transition-all"
                >
                  <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={e => (e.currentTarget.src = 'https://images.unsplash.com/photo-1583309219338-a582f1db9a77?auto=format&fit=crop&q=80&w=400')} />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="font-bold text-white text-sm">{d.name}</p>
                    <p className="text-xs text-brand-400">{d.count} places</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Personalized Recommendation ────────────────────────────── */}
        {recommendedPlaces.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-display font-bold">
                  {lastViewedCat ? `✨ More ${lastViewedCat}` : '✨ Just for You'}
                </h2>
                <p className="text-slate-400 text-sm mt-1">Based on your recent interest</p>
              </div>
            </div>
            <div className="flex overflow-x-auto gap-6 pb-6 snap-x" style={{ scrollbarWidth: 'none' }}>
              {recommendedPlaces.map(place => (
                <Link
                  key={place.id}
                  to={`/place/${place.id}`}
                  className="shrink-0 w-[85vw] md:w-[350px] snap-start group glass-card rounded-2xl overflow-hidden hover:-translate-y-1 transition-all border border-slate-700/50 hover:border-brand-500/30 hover:shadow-[0_10px_30px_rgba(34,197,94,0.1)] flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img src={place.image} alt={place.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={e => (e.currentTarget.src = 'https://images.unsplash.com/photo-1583309219338-a582f1db9a77?auto=format&fit=crop&q=80&w=600')} />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-brand-400 transition-colors tracking-wide">{place.name}</h3>
                    <div className="flex items-center text-slate-400 text-sm mb-4 font-medium">
                      <MapPin size={16} className="mr-1.5 text-brand-500" /> {place.district}
                    </div>
                    <p className="text-slate-300 line-clamp-2 text-sm flex-grow mb-6 leading-relaxed">{place.description}</p>
                    <div className="mt-auto border-t border-slate-700/50 pt-4 flex justify-between items-center">
                      <span className="text-white font-bold">{place.entryFee}</span>
                      <span className="text-brand-400 font-semibold text-sm group-hover:translate-x-1 transition-transform">Explore →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── Services ──────────────────────────────────────────────── */}
        <section className="mb-12">
          <h2 className="text-3xl font-display font-bold mb-6">🌐 All Services</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <Utensils size={28} />, label: 'Local Food', sub: 'Biryani & more', path: '/food', color: 'from-orange-500/20 to-red-500/20 border-orange-500/30 text-orange-400' },
              { icon: <Hotel size={28} />, label: 'Hotels & Stays', sub: 'Book your comfort', path: '/hotels', color: 'from-brand-900/30 to-brand-800/20 border-brand-700/40 text-brand-300' },
              { icon: <Car size={28} />, label: 'Transport', sub: 'Plan your route', path: '/transport', color: 'from-purple-500/20 to-violet-500/20 border-purple-500/30 text-purple-400' },
              { icon: <Landmark size={28} />, label: 'Culture & Events', sub: 'Festivals & Art', path: '/culture', color: 'from-brand-500/20 to-brand-700/20 border-brand-500/30 text-brand-400' },
            ].map(s => (
              <Link key={s.path} to={s.path} className={`glass-card rounded-2xl p-6 border bg-gradient-to-br ${s.color} hover:-translate-y-1 transition-all group`}>
                <div className="mb-3">{s.icon}</div>
                <h3 className="font-bold text-white text-lg">{s.label}</h3>
                <p className="text-slate-400 text-sm mt-1">{s.sub}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Quick Trip CTA Card ─────────────────────────────────────── */}
        <section className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="relative overflow-hidden rounded-3xl border border-brand-500/30 bg-gradient-to-br from-brand-900/40 via-[#1a1520] to-brand-800/20 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6"
          >
            {/* decorative glow */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(205,184,133,0.08) 0%, transparent 70%)' }} />
            <div className="text-5xl shrink-0">⚡</div>
            <div className="flex-1 text-center md:text-left">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-400 mb-1">Plan Instantly</p>
              <h3 className="text-2xl font-bold font-display text-white mb-1">1-Day Quick Trip</h3>
              <p className="text-slate-400 text-sm">Get a ready-made itinerary for Hyderabad's top spots in one click.</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="shrink-0 px-7 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest text-[#0D0B18] bg-gradient-to-r from-brand-400 to-brand-500 hover:from-brand-300 hover:to-brand-400 transition-all hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(205,184,133,0.3)]"
            >
              Generate Trip ⚡
            </button>
          </motion.div>
        </section>

        {/* ── User Points Banner ─────────────────────────────────────── */}
        <section className="mb-16">
          <div className="glass rounded-2xl p-6 border border-brand-500/20 bg-gradient-to-br from-brand-900/20 to-brand-800/10 flex flex-col md:flex-row items-center gap-6">
            <div className="text-5xl">🏆</div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold font-display mb-1">Earn Explorer Points</h3>
              <p className="text-slate-400">Visit places to +10 pts · Bookmark favorites to +5 pts · Unlock levels</p>
            </div>
            <Link to="/profile" className="btn-primary px-8 py-3 font-bold shrink-0">My Profile →</Link>
          </div>
        </section>
      </div>

      <QuickTripModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

// Reference for Map icon
const Map = ({ size, className }: { size: number; className?: string }) => (
  <MapIcon size={size} className={className} />
);
const Hotel = ({ size, className }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16"/><path d="M1 21h22"/><path d="M9 7h1"/><path d="M9 11h1"/><path d="M9 15h1"/><path d="M14 7h1"/><path d="M14 11h1"/><path d="M14 15h1"/></svg>
);
const Car = ({ size, className }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 17H5"/><path d="M19 17a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/><path d="M5 9l1.5-4h11L19 9"/></svg>
);

export default HomePage;
