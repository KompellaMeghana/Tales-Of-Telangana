import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Star, Clock, Ticket, Share2, Heart, Plus, Navigation, ChevronLeft, ChevronRight, CheckCircle2, Glasses, X, Maximize2 } from 'lucide-react';
import { PLACES } from '../data';
import type { Place } from '../data';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser } from '../contexts';

// ─── VR Modal ────────────────────────────────────────────────────────────────
const VRModal = ({ place, onClose, getDirectionsUrl }: { place: Place; onClose: () => void; getDirectionsUrl: () => string }) => {
  const [mode, setMode] = useState<'video' | 'street' | 'photo'>(place.vrVideoId ? 'video' : 'street');
  const [loaded, setLoaded] = useState(false);
  const [panX, setPanX] = useState(0);

  // Google Maps Street View embed — uses lat/lng directly, NO API key needed
  const streetViewUrl =
    `https://maps.google.com/maps?q=${place.lat},${place.lng}` +
    `&layer=c&cbp=11,0,0,0,0&cbll=${place.lat},${place.lng}&output=embed&z=14`;

  // Photo panorama pan animation
  useEffect(() => {
    if (mode !== 'photo') return;
    let frame: number;
    let start: number | null = null;
    const animate = (ts: number) => {
      if (!start) start = ts;
      const t = (ts - start) / 25000;
      setPanX(Math.sin(t * Math.PI * 2) * 10);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [mode]);

  useEffect(() => { setLoaded(false); }, [mode]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col bg-black"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      {/* Top HUD */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/90 to-transparent pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="w-9 h-9 rounded-full bg-brand-500 flex items-center justify-center shadow-lg">
            <Glasses size={18} className="text-black" />
          </div>
          <div>
            <p className="text-white font-bold text-sm uppercase tracking-widest leading-none">360° VR Tour</p>
            <p className="text-brand-400 text-xs mt-0.5">{place.name}</p>
          </div>
        </div>
        <div className="flex gap-2 pointer-events-auto">
          {place.vrVideoId && (
            <button
              onClick={() => setMode('video')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${mode === 'video' ? 'bg-brand-500 text-black border-brand-500' : 'border-white/20 text-white/70 bg-black/40 hover:bg-white/10'}`}
            >
              🥽 360° VR
            </button>
          )}
          <button
            onClick={() => setMode('street')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${mode === 'street' ? 'bg-brand-500 text-black border-brand-500' : 'border-white/20 text-white/70 bg-black/40 hover:bg-white/10'}`}
          >
            🌐 Street View
          </button>
          <button
            onClick={() => setMode('photo')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${mode === 'photo' ? 'bg-brand-500 text-black border-brand-500' : 'border-white/20 text-white/70 bg-black/40 hover:bg-white/10'}`}
          >
            📸 Photo
          </button>
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm ml-2">
            <X size={18} className="text-white" />
          </button>
        </div>
      </div>
      
      {/* YouTube VR Mode */}
      {mode === 'video' && place.vrVideoId && (
        <div className="relative w-full h-full bg-black">
          {!loaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-10 gap-4">
              <div className="w-14 h-14 rounded-full border-4 border-brand-500/30 border-t-brand-500 animate-spin" />
              <p className="text-white/60 text-sm font-medium">Launching VR Experience…</p>
            </div>
          )}
          <iframe
            key={place.vrVideoId}
            className="w-full h-full border-0"
            src={`https://www.youtube.com/embed/${place.vrVideoId}?autoplay=1&mute=0&rel=0&iv_load_policy=3&modestbranding=1&enablejsapi=1`}
            title="360° VR Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            onLoad={() => setLoaded(true)}
          />
        </div>
      )}

      {/* Street View Mode */}
      {mode === 'street' && (
        <div className="relative w-full h-full">
          {!loaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-10 gap-4">
              <div className="w-14 h-14 rounded-full border-4 border-brand-500/30 border-t-brand-500 animate-spin" />
              <p className="text-white/60 text-sm font-medium">Loading Street View…</p>
              <p className="text-brand-400/60 text-xs">{place.name}</p>
            </div>
          )}
          <iframe
            key={streetViewUrl}
            title="Google Street View"
            className="w-full h-full border-0"
            src={streetViewUrl}
            allowFullScreen
            loading="lazy"
            onLoad={() => setLoaded(true)}
          />
        </div>
      )}

      {/* Photo Panorama Mode */}
      {mode === 'photo' && (
        <div className="relative w-full h-full overflow-hidden bg-black">
          <motion.img
            src={place.image}
            alt={place.name}
            className="absolute inset-0 w-[130%] h-full object-cover"
            style={{ left: '-15%' }}
            animate={{ x: panX + '%' }}
            transition={{ duration: 0.15, ease: 'linear' }}
            onError={(e) => { e.currentTarget.src = 'https://upload.wikimedia.org/wikipedia/commons/7/71/Charminar_Hyderabad_1.jpg'; }}
          />
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.75) 100%)' }} />
          <div className="absolute inset-y-0 left-1/2 w-px bg-white/10 pointer-events-none" />
          <motion.div
            className="absolute left-0 right-0 h-[2px] bg-brand-500/20 pointer-events-none"
            animate={{ top: ['5%', '95%', '5%'] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2">
            <div className="px-5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white/50 text-xs tracking-widest uppercase">
              🔄 Panoramic View — {place.name}
            </div>
          </div>
        </div>
      )}

      {/* Bottom bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-center gap-3 px-4 py-4 bg-gradient-to-t from-black/90 to-transparent">
        <a
          href={`https://www.google.com/maps/@${place.lat},${place.lng},3a,75y,0h,90t/data=!3m1!1e3`}
          target="_blank" rel="noreferrer"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-500 text-black font-bold text-sm hover:bg-brand-400 transition-colors shadow-lg"
        >
          <Maximize2 size={15} /> Open in Google Maps
        </a>
        <a
          href={getDirectionsUrl()}
          target="_blank" rel="noreferrer"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/20 text-white/70 text-sm font-medium hover:bg-white/10 transition-colors backdrop-blur-sm"
        >
          📍 Navigate Here
        </a>
      </div>
    </motion.div>
  );
};

// ─── Place Detail Page ────────────────────────────────────────────────────────
const PlaceDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userState, visitPlace, toggleBookmark } = useUser();
  const [currentImg, setCurrentImg] = useState(0);
  const [showVR, setShowVR] = useState(false);
  const [userLoc, setUserLoc] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => {},
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, []);

  const place = PLACES.find((p: Place) => p.id === id);

  if (!place) return (
    <div className="h-screen flex flex-col items-center justify-center text-slate-400">
      <p className="text-2xl font-bold mb-4">Place not found</p>
      <Link to="/explore" className="btn-primary">← Back to Explore</Link>
    </div>
  );

  const getDirectionsUrl = () => {
    if (userLoc) return `https://www.google.com/maps/dir/${userLoc.lat},${userLoc.lng}/${place.lat},${place.lng}`;
    return `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;
  };

  const isVisited = userState.visitedPlaces.includes(place.id);
  const isBookmarked = userState.bookmarkedPlaces.includes(place.id);

  const gallery = [
    place.image,
  ];

  const nearbyPlaces = PLACES
    .filter((p: Place) => p.district === place.district && p.id !== place.id)
    .slice(0, 5);

  const nextImg = () => setCurrentImg(prev => (prev + 1) % gallery.length);
  const prevImg = () => setCurrentImg(prev => (prev - 1 + gallery.length) % gallery.length);

  return (
    <div className="animate-fade-in pb-20 md:pb-0">

      {/* VR Modal */}
      <AnimatePresence>
        {showVR && <VRModal place={place} onClose={() => setShowVR(false)} getDirectionsUrl={getDirectionsUrl} />}
      </AnimatePresence>

      {/* ── Image Gallery ─────────────────────────────────────────── */}
      <div className="relative h-[65vh] md:h-[600px] w-full overflow-hidden group">
        <button onClick={() => navigate(-1)} className="absolute top-4 left-4 z-50 btn-icon bg-dark-bg/50 backdrop-blur-md">
          <ArrowLeft size={24} />
        </button>
        <div className="absolute top-4 right-4 z-50 flex gap-3">
          <button
            onClick={() => setShowVR(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-500/20 backdrop-blur-md border border-brand-500/50 text-brand-400 font-bold text-sm hover:bg-brand-500/40 transition-all hover:scale-105"
          >
            <Glasses size={18} /> 360° VR Tour
          </button>
          <button className="btn-icon bg-dark-bg/50 backdrop-blur-md hover:bg-brand-500 hover:border-brand-500">
            <Share2 size={20} />
          </button>
          <button onClick={() => toggleBookmark(place.id)} className={`btn-icon bg-dark-bg/50 backdrop-blur-md ${isBookmarked ? 'bg-red-500 border-red-500' : 'hover:bg-red-500 hover:border-red-500'}`}>
            <Heart size={20} className={isBookmarked ? 'fill-white' : ''} />
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.img
            key={currentImg}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            src={gallery[currentImg]}
            alt={place.name}
            className="w-full h-full object-cover"
            onError={e => (e.currentTarget.src = 'https://upload.wikimedia.org/wikipedia/commons/7/71/Charminar_Hyderabad_1.jpg')}
          />
        </AnimatePresence>

        <button onClick={prevImg} className="absolute left-4 top-1/2 -translate-y-1/2 z-40 bg-dark-bg/50 backdrop-blur-md p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brand-500">
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextImg} className="absolute right-4 top-1/2 -translate-y-1/2 z-40 bg-dark-bg/50 backdrop-blur-md p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brand-500">
          <ChevronRight size={24} />
        </button>

        <div className="absolute bottom-28 md:bottom-32 w-full flex justify-center gap-2 z-40">
          {gallery.map((_, i) => (
            <button key={i} onClick={() => setCurrentImg(i)} className={`h-2 rounded-full transition-all ${i === currentImg ? 'bg-brand-500 w-6' : 'bg-white/50 w-2 hover:bg-white'}`} />
          ))}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/30 to-transparent z-10 pointer-events-none" />

        <div className="absolute bottom-6 left-0 w-full p-6 md:p-12 max-w-screen-xl mx-auto z-20">
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
            <span className="bg-brand-600 inline-block px-4 py-1.5 rounded-full text-xs font-bold text-white mb-3 uppercase tracking-widest shadow-lg">
              {place.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-3 uppercase tracking-wide drop-shadow-lg">{place.name}</h1>
            <div className="flex flex-wrap items-center text-slate-200 gap-4">
              <span className="flex items-center text-lg"><MapPin size={20} className="mr-2 text-brand-500" /> {place.district}</span>
              <span className="flex items-center text-yellow-400 text-lg font-bold">
                <Star size={20} className="mr-2 fill-yellow-400" /> {place.rating}
                {place.reviews && <span className="text-slate-300 font-normal ml-1 text-base">({place.reviews.toLocaleString()} reviews)</span>}
              </span>
              {isVisited && (
                <span className="flex items-center text-brand-400 font-bold text-sm">
                  <CheckCircle2 size={18} className="mr-1" /> Visited
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Content ───────────────────────────────────────────────── */}
      <div className="max-w-screen-xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-8">

          {/* About */}
          <section className="glass rounded-2xl p-6 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.2)]">
            <h2 className="text-3xl font-display font-bold mb-6 flex items-center gap-3">
              <span className="w-1.5 h-8 bg-brand-500 rounded-full inline-block" /> The Experience
            </h2>
            <p className="text-slate-300 leading-relaxed text-lg mb-6">{place.description}</p>
            <p className="text-slate-300 leading-relaxed text-base">
              Immerse yourself in the rich culture and history of Telangana. This destination offers a deep dive into the heritage that shapes the state's legendary architectural and natural legacy.
            </p>
          </section>

          {/* Highlights */}
          {place.highlights && place.highlights.length > 0 && (
            <section className="glass rounded-2xl p-6 md:p-8">
              <h2 className="text-2xl font-display font-bold mb-6">✨ Highlights</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {place.highlights.map((h: string) => (
                  <div key={h} className="bg-dark-bg/50 rounded-xl p-4 text-center border border-slate-700/50 hover:border-brand-500/30 transition-colors">
                    <p className="text-sm font-semibold text-slate-200">{h}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Map */}
          <section className="glass rounded-2xl p-6 md:p-10">
            <h2 className="text-3xl font-display font-bold mb-6 flex items-center gap-3">
              <Navigation className="text-brand-500" size={32} /> Location
            </h2>
            <div className="w-full h-[350px] rounded-2xl overflow-hidden relative">
              <iframe
                title="Google Maps"
                className="w-full h-full border-0"
                loading="lazy"
                src={`https://maps.google.com/maps?q=${place.lat},${place.lng}&z=14&output=embed`}
              />
              <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-4 text-sm flex justify-between items-center border border-white/10 backdrop-blur-xl">
                <span className="font-mono text-base text-slate-200">{place.lat.toFixed(4)}°N, {place.lng.toFixed(4)}°E</span>
                <a
                  href={getDirectionsUrl()}
                  target="_blank" rel="noreferrer"
                  className="btn-primary py-2 px-5 text-sm"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* ── Sidebar ───────────────────────────────────────────────── */}
        <div className="w-full lg:w-[380px]">
          <div className="lg:sticky lg:top-24 space-y-6">

            <div className="glass rounded-2xl p-8 border border-white/5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-3xl" />
              <h3 className="text-2xl font-bold mb-8 font-display">Essential Info</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-dark-bg p-3 rounded-xl border border-dark-border mr-4"><Clock className="text-brand-500" size={22} /></div>
                  <div>
                    <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Timings</h4>
                    <p className="text-lg font-medium text-white">{place.timings}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-dark-bg p-3 rounded-xl border border-dark-border mr-4"><Ticket className="text-brand-500" size={22} /></div>
                  <div>
                    <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Entry Fee</h4>
                    <p className="text-lg font-medium text-white">{place.entryFee}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-dark-bg p-3 rounded-xl border border-dark-border mr-4"><MapPin className="text-brand-500" size={22} /></div>
                  <div>
                    <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">District</h4>
                    <p className="text-lg font-medium text-white">{place.district}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3 border-t border-dark-border pt-6">
                <button
                  onClick={() => setShowVR(true)}
                  className="w-full py-3 flex items-center justify-center font-bold gap-2 rounded-xl border border-brand-500/50 text-brand-400 bg-brand-500/10 hover:bg-brand-500/20 transition-all text-sm"
                >
                  <Glasses size={18} /> Launch 360° VR Tour
                </button>
                <button
                  onClick={() => visitPlace(place.id)}
                  className={`w-full py-4 flex items-center justify-center text-lg font-bold gap-3 rounded-xl transition-all ${isVisited ? 'bg-green-600/20 border border-green-500 text-green-400' : 'btn-primary shadow-[0_10px_30px_rgba(34,197,94,0.3)] hover:shadow-[0_10px_40px_rgba(34,197,94,0.5)] transform hover:-translate-y-1'}`}
                >
                  {isVisited ? <><CheckCircle2 size={22} /> Visited! (+10 pts)</> : <><Plus size={22} strokeWidth={3} /> Mark as Visited</>}
                </button>
                <button
                  onClick={() => toggleBookmark(place.id)}
                  className={`w-full py-3 flex items-center justify-center font-bold gap-2 rounded-xl border transition-all ${isBookmarked ? 'bg-red-500/20 border-red-400 text-red-400' : 'border-slate-600 text-slate-300 hover:border-brand-500 hover:text-brand-400'}`}
                >
                  <Heart size={18} className={isBookmarked ? 'fill-red-400' : ''} />
                  {isBookmarked ? 'Bookmarked' : 'Bookmark Place'}
                </button>
              </div>
            </div>

            {nearbyPlaces.length > 0 && (
              <div className="glass rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-5 font-display">More in {place.district}</h3>
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
                  {nearbyPlaces.map((np: Place) => (
                    <Link to={`/place/${np.id}`} key={np.id} className="flex gap-3 items-center group cursor-pointer bg-dark-bg/50 hover:bg-slate-800 p-3 rounded-xl transition-all border border-transparent hover:border-brand-500/30">
                      <img src={np.image} alt={np.name} className="w-16 h-16 rounded-lg object-cover shadow-md shrink-0"
                        onError={e => (e.currentTarget.src = 'https://upload.wikimedia.org/wikipedia/commons/7/71/Charminar_Hyderabad_1.jpg')} />
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold uppercase group-hover:text-brand-400 transition-colors text-sm truncate">{np.name}</h4>
                        <div className="flex items-center text-yellow-400 text-xs mt-1 font-bold">
                          <Star size={11} className="fill-yellow-400 mr-1" /> {np.rating}
                        </div>
                        <div className="text-slate-400 text-xs mt-1">{np.category}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 glass md:hidden border-t border-white/10 p-4 pb-safe flex gap-3">
        <button onClick={() => setShowVR(true)} className="flex-1 border font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 bg-brand-500/10 border-brand-500/50 text-brand-400">
          <Glasses size={18} /> 360° VR
        </button>
        <button onClick={() => visitPlace(place.id)} className={`flex-1 font-bold py-3 rounded-xl flex items-center justify-center gap-2 ${isVisited ? 'bg-green-600/20 border border-green-500 text-green-400' : 'btn-primary'}`}>
          {isVisited ? <><CheckCircle2 size={18} /> Visited!</> : <><Plus size={18} /> Mark Visited</>}
        </button>
      </div>
    </div>
  );
};

export default PlaceDetailPage;
