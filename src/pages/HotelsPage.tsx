import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Star, MapPin, ChevronDown, Navigation } from 'lucide-react';
import { HOTELS } from '../hotelsData';

const HotelsPage = () => {
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [isLocating, setIsLocating] = useState(false);

  // Dynamically get available districts
  const availableDistricts = Array.from(new Set(HOTELS.map(h => h.district))).sort();

  // Filter hotels by selected district (Limit initial render of 'All' to 40 to prevent DOM/Framer lag with 660 items)
  const filteredHotels = selectedDistrict === 'All' 
    ? HOTELS.slice(0, 40) 
    : HOTELS.filter(h => h.district === selectedDistrict);

  const handleLocateMe = () => {
    if (!("geolocation" in navigator)) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          // Nominatim REQUIRES a User-Agent header, otherwise it returns 403/empty
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=en`,
            { headers: { "User-Agent": "TalesOfTelangana/1.0 (contact@talesoftelangana.in)" } }
          );

          if (!res.ok) throw new Error(`Nominatim returned ${res.status}`);
          const data = await res.json();

          // Nominatim returns different fields for Indian districts — try all of them
          const addr = data.address || {};
          const candidates = [
            addr.state_district,
            addr.county,
            addr.district,
            addr.city_district,
            addr.municipality,
            addr.city,
            addr.town,
            addr.suburb,
          ]
            .filter(Boolean)
            .map((s: string) => s.replace(/ district$/i, "").replace(/ mandal$/i, "").trim());

          // Try to match any candidate against our known districts (bidirectional partial match)
          let match: string | undefined;
          for (const candidate of candidates) {
            match = availableDistricts.find(
              (d) =>
                d.toLowerCase() === candidate.toLowerCase() ||
                candidate.toLowerCase().includes(d.toLowerCase()) ||
                d.toLowerCase().includes(candidate.toLowerCase())
            );
            if (match) break;
          }

          if (match) {
            setSelectedDistrict(match);
          } else {
            const detected = candidates.join(", ") || "Unknown area";
            alert(`Detected: ${detected}\n\nWe couldn't match this to a Telangana district in our directory. Try selecting manually.`);
          }
        } catch (error) {
          console.error("Location error:", error);
          alert("Could not detect your location. Please allow location access and try again.");
        } finally {
          setIsLocating(false);
        }
      },
      (err) => {
        setIsLocating(false);
        if (err.code === 1) alert("Location access was denied. Please allow it in your browser settings.");
        else if (err.code === 2) alert("Location unavailable. Make sure GPS/location services are enabled.");
        else alert("Location request timed out. Please try again.");
      },
      { timeout: 10000, enableHighAccuracy: false }
    );
  };

  return (
    <div className="animate-fade-in w-full max-w-screen-xl mx-auto px-4 py-8 pb-24 md:pb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-3">Stays & Rest</h1>
          <p className="text-slate-400 text-lg">Find the perfect blend of heritage and comfort across Telangana.</p>
        </div>
        
        {/* District Filter & Locate Me */}
        <div className="flex flex-col sm:flex-row gap-3 items-end">
          <div className="relative min-w-[250px]">
            <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">
              Filter by District
            </label>
            <div className="relative">
              <select 
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full bg-dark-bg border border-slate-700/50 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-brand-500 font-bold"
              >
                <option value="All">All Districts</option>
                {availableDistricts.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
            </div>
          </div>
          <button 
            onClick={handleLocateMe}
            disabled={isLocating}
            className="h-[50px] px-6 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-brand-400 font-bold flex items-center gap-2 transition-all disabled:opacity-50"
          >
            <Navigation size={18} className={isLocating ? "animate-pulse" : ""} />
            {isLocating ? 'Locating...' : 'Locate Me'}
          </button>
        </div>
      </div>

      <div className="mb-6 flex justify-between items-center text-slate-400">
        <p>
          {selectedDistrict === 'All' 
            ? <>Showing <span className="text-white font-bold">Top 40</span> hotels across all districts</>
            : <>Showing <span className="text-white font-bold">{filteredHotels.length}</span> hotels in {selectedDistrict}</>
          }
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredHotels.map((hotel, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              key={hotel.id}
              className="glass rounded-2xl overflow-hidden flex flex-col sm:flex-row hover:shadow-[0_10px_30px_rgba(255,255,255,0.05)] transition-shadow duration-300 border border-slate-700/50"
            >
              {/* Image */}
              <div className="sm:w-2/5 h-56 sm:h-auto relative overflow-hidden group">
                <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-2 left-2 bg-dark-bg/80 backdrop-blur-md px-2 py-1 rounded-md flex items-center space-x-1 border border-white/10 text-xs">
                  <Star className="text-yellow-400 fill-yellow-400" size={12} />
                  <span className="font-bold">{hotel.rating}</span>
                  <span className="text-slate-400">({hotel.reviews})</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 sm:w-3/5 flex flex-col h-full bg-dark-bg/40">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-xl font-bold font-display leading-tight">{hotel.name}</h3>
                </div>
                
                <div className="flex items-center text-slate-400 text-sm mb-3">
                  <MapPin size={14} className="mr-1 text-brand-500" /> {hotel.district}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {hotel.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase font-bold tracking-wider text-brand-400 bg-brand-500/10 px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-col pt-3 border-t border-slate-700/50">
                  <p className="text-xs text-slate-400 mb-2 font-bold uppercase tracking-wider">Compare Prices</p>
                  
                  <div className="flex flex-col space-y-2">
                    {hotel.platforms.map((platform, pIdx) => (
                      <a 
                        key={pIdx}
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-brand-500/10 transition-colors border border-white/5 hover:border-brand-500/30 group"
                      >
                        <span className="text-sm font-medium text-slate-300 group-hover:text-brand-300 transition-colors">{platform.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-white group-hover:text-brand-400 transition-colors">{platform.price}</span>
                          <ExternalLink size={14} className="text-slate-500 group-hover:text-brand-400 transition-colors" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HotelsPage;
