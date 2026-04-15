import React, { useState, useEffect } from 'react';
import { Search, Filter, Star, Grid3X3, Map as MapIcon, Frown, Heart, MapPin } from 'lucide-react';
import { PLACES, DISTRICTS, CATEGORIES } from '../data';
import type { Place } from '../data';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser, useToast } from '../contexts';
import MapView from '../components/MapView';

const ExplorePage = () => {
  const [searchParams] = useSearchParams();
  const { userState, toggleBookmark } = useUser();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('cat') || 'All');
  const [selectedDistrict, setSelectedDistrict] = useState<string>(searchParams.get('district') || 'All');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  useEffect(() => {
    const q = searchParams.get('q'); if (q) setSearchTerm(q);
    const cat = searchParams.get('cat'); if (cat) setSelectedCategory(cat);
    const district = searchParams.get('district'); if (district) setSelectedDistrict(district);
  }, [searchParams]);

  const filteredPlaces = PLACES.filter(place => {
    const matchesSearch = place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      place.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
      place.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || place.category === selectedCategory;
    const matchesDistrict = selectedDistrict === 'All' || place.district === selectedDistrict;
    return matchesSearch && matchesCategory && matchesDistrict;
  });

  return (
    <div className="animate-fade-in w-full max-w-screen-xl mx-auto px-4 py-8">

      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold mb-2">Explore Telangana</h1>
          <p className="text-slate-400">Find the perfect destinations across all 33 districts — <span className="text-brand-400 font-semibold">{filteredPlaces.length} results</span></p>
        </div>
        <div className="w-full md:w-[400px] glass rounded-full p-2 flex items-center border border-slate-700 focus-within:border-brand-400 transition-colors">
          <div className="pl-3 pr-2 text-slate-400"><Search size={20} /></div>
          <input
            type="text"
            placeholder="Search places, districts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-grow bg-transparent border-none outline-none text-white placeholder-slate-400 text-sm py-2 px-2"
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="pr-3 text-slate-400 hover:text-white">✕</button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="glass rounded-2xl p-4 mb-8 flex flex-wrap gap-4 items-center border border-slate-700/50">
        <div className="flex items-center gap-2 mr-2 text-slate-300">
          <Filter size={18} />
          <span className="font-medium text-sm">Filter:</span>
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-dark-bg border border-dark-border text-white text-sm rounded-lg py-2.5 px-4 outline-none focus:border-brand-500"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select
          value={selectedDistrict}
          onChange={(e) => setSelectedDistrict(e.target.value)}
          className="bg-dark-bg border border-dark-border text-white text-sm rounded-lg py-2.5 px-4 outline-none focus:border-brand-500"
        >
          <option value="All">All Districts</option>
          {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>

        {(selectedCategory !== 'All' || selectedDistrict !== 'All' || searchTerm) && (
          <button
            onClick={() => { setSelectedCategory('All'); setSelectedDistrict('All'); setSearchTerm(''); }}
            className="text-xs text-red-400 hover:text-red-300 border border-red-400/30 px-3 py-2 rounded-lg hover:bg-red-400/10 transition-colors"
          >
            Clear Filters
          </button>
        )}

        <div className="flex bg-dark-bg border border-dark-border rounded-lg overflow-hidden ml-auto">
          <button onClick={() => setViewMode('grid')} className={`px-4 py-2 flex items-center gap-2 ${viewMode === 'grid' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}>
            <Grid3X3 size={18} /> <span className="hidden sm:inline text-sm">Grid</span>
          </button>
          <button onClick={() => setViewMode('map')} className={`px-4 py-2 flex items-center gap-2 ${viewMode === 'map' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}>
            <MapIcon size={18} /> <span className="hidden sm:inline text-sm">Map</span>
          </button>
        </div>
      </div>

      {/* Category Tags */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1 scrollbar-hide">
        {['All', ...CATEGORIES].map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${selectedCategory === cat ? 'bg-brand-600 text-white' : 'glass border border-slate-700 text-slate-400 hover:border-brand-500/50 hover:text-slate-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        filteredPlaces.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPlaces.map(place => {
              const isBookmarked = userState.bookmarkedPlaces.includes(place.id);
              return (
                <div key={place.id} className="glass-card group overflow-hidden flex flex-col hover:shadow-[0_10px_30px_rgba(255,255,255,0.05)] hover:-translate-y-1 transition-all duration-300">
                  <Link
                    to={`/place/${place.id}`}
                    onClick={() => localStorage.setItem('lastViewedCategory', place.category)}
                    className="relative h-48 overflow-hidden block"
                  >
                    <img
                      src={place.image} alt={place.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={e => (e.currentTarget.src = 'https://upload.wikimedia.org/wikipedia/commons/7/71/Charminar_Hyderabad_1.jpg')}
                    />
                    <div className="absolute top-3 right-3 bg-dark-bg/80 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1 border border-white/10 text-xs">
                      <Star className="text-yellow-400 fill-yellow-400" size={10} />
                      <span className="font-bold">{place.rating}</span>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-brand-600 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider">
                      {place.category}
                    </div>
                    {userState.visitedPlaces.includes(place.id) && (
                      <div className="absolute top-3 left-3 bg-green-600/80 px-2 py-1 rounded-full text-xs font-bold">✓ Visited</div>
                    )}
                  </Link>
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="flex items-start justify-between mb-1">
                      <Link to={`/place/${place.id}`}><h3 className="text-lg font-bold font-display group-hover:text-brand-400 transition-colors">{place.name}</h3></Link>
                      <button onClick={() => toggleBookmark(place.id)} className="p-1.5 rounded-full hover:bg-white/10 transition-colors shrink-0">
                        <Heart size={15} className={`transition-colors ${isBookmarked ? 'fill-red-400 text-red-400' : 'text-slate-400'}`} />
                      </button>
                    </div>
                    <div className="flex items-center text-slate-400 text-sm mb-3">
                      <MapPin size={13} className="mr-1 text-brand-500" /> {place.district}
                    </div>
                    <p className="text-slate-300 line-clamp-2 text-sm flex-grow mb-4">{place.description}</p>
                    <div className="mt-auto border-t border-slate-700/50 pt-3 flex justify-between items-center text-sm">
                      <span className="text-white font-bold">{place.entryFee}</span>
                      <Link to={`/place/${place.id}`} className="text-brand-400 font-semibold group-hover:translate-x-1 transition-transform">Explore →</Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-20 text-center flex flex-col items-center glass rounded-2xl border border-dashed border-slate-700">
            <div className="bg-slate-800 p-6 rounded-full mb-6"><Frown className="text-brand-500" size={48} /></div>
            <h3 className="text-2xl font-bold font-display mb-2">No destinations found</h3>
            <p className="text-slate-400 text-lg max-w-md">Try adjusting your search or filters.</p>
            <button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); setSelectedDistrict('All'); }} className="mt-6 btn-secondary px-8 font-bold">Clear Filters</button>
          </div>
        )
      )}

      {/* Map View */}
      {viewMode === 'map' && (
        <div className="relative">
          <MapView places={filteredPlaces} />
        </div>
      )}

    </div>
  );
};

export default ExplorePage;
