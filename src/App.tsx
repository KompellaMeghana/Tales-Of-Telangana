import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Compass, CalendarDays, Hotel, UtensilsCrossed, Car, User, CheckCircle, XCircle, Info, AlertTriangle, Palette, Images, LogOut, Gamepad2, X, MapPin, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import PlaceDetailPage from './pages/PlaceDetailPage';
import AIPlannerPage from './pages/AIPlannerPage';
import CulturePage from './pages/CulturePage';
import HotelsPage from './pages/HotelsPage';
import FoodPage from './pages/FoodPage';
import TransportPage from './pages/TransportPage';
import AdminDashboard from './pages/AdminDashboard';
import ChatbotOverlay from './components/ChatbotOverlay';
import EventsPage from './pages/EventsPage';
import EmergencyPage from './pages/EmergencyPage';
import ArtisanPage from './pages/ArtisanPage';
import BlogPage from './pages/BlogPage';
import HandicraftsPage from './pages/HandicraftsPage';
import ExplorerHubPage from './pages/ExplorerHubPage';
import LoginPage from './pages/LoginPage';
import GamesPage from './pages/GamesPage';
import { LanguageSwitcher } from './i18n';
import { PLACES } from './data';
import type { 
  UserState, Toast, ToastType
} from './contexts';
import { 
  ToastContext, UserContext, useUser, LangContext, useLang, AuthContext, useAuth
} from './contexts';

const ToastIcons = { success: <CheckCircle size={18}/>, error: <XCircle size={18}/>, info: <Info size={18}/> };

const ToastContainer = ({ toasts, onRemove }: { toasts: Toast[]; onRemove: (id: number) => void }) => (
  <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[300] flex flex-col gap-2 items-center">
    <AnimatePresence>
      {toasts.map(t => (
        <motion.div
          key={t.id}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          onClick={() => onRemove(t.id)}
          className={`toast-${t.type} cursor-pointer whitespace-nowrap`}
        >
          {ToastIcons[t.type]}
          {t.message}
        </motion.div>
      ))}
    </AnimatePresence>
  </div>
);

// ─── Page Transitions — Apple-style scale (subtle & premium) ─────────────
const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.98 }}
    transition={{ duration: 0.22, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

// ─── Navigation ───────────────────────────────────────────────────────────
const Navigation = ({ onLogout }: { onLogout: () => void }) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (location.pathname === '/admin') return null;

  const navItems = [
    { path: '/', icon: <Home size={22} />, label: 'Home' },
    { path: '/explore', icon: <Compass size={22} />, label: 'Explore' },
    { path: '/food', icon: <UtensilsCrossed size={22} />, label: 'Food' },
    { path: '/transport', icon: <Car size={22} />, label: 'Transit' },
    { path: '/planner', icon: <CalendarDays size={22} />, label: 'Planner' },
    { path: '/events', icon: <CalendarDays size={22} />, label: 'Events' },
    { path: '/hotels', icon: <Hotel size={22} />, label: 'Stays' },
    { path: '/handicrafts', icon: <Palette size={22} />, label: 'Crafts' },
    { path: '/explorer-hub', icon: <Images size={22} />, label: 'Gallery' },
    { path: '/games', icon: <Gamepad2 size={22} />, label: 'Games' },
  ];

  const { lang, setLang } = useLang();

  return (
    <nav className={`fixed bottom-0 left-0 right-0 z-50 md:bottom-auto md:top-0 md:h-16 flex items-center justify-center pb-safe transition-all duration-300 ${
      isScrolled ? 'glass-nav' : 'md:bg-transparent glass-panel border-t md:border-t-0'
    }`}>
      <div className="flex w-full max-w-screen-xl justify-around md:justify-between items-center px-4 h-full py-2 md:py-0">
        <Link to="/" className="hidden md:flex items-center space-x-2 font-display font-bold text-xl tracking-wider text-brand-500 hover:text-brand-400 transition-colors md:-ml-4 lg:-ml-8 xl:-ml-12">
          <span>TALES OF TELANGANA</span>
        </Link>
        <div className="flex justify-around w-full md:w-auto md:space-x-8">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}
                className="relative flex flex-col items-center justify-center space-y-1 group"
              >
                {/* Mobile: pill highlight for active */}
                {isActive && (
                  <div className="absolute inset-0 md:hidden rounded-xl bg-brand-500/10" />
                )}
                <div className={`relative z-10 transition-all duration-200 ${
                  isActive ? 'text-brand-500' : 'text-slate-400 group-hover:text-slate-200'
                }`}>
                  {item.icon}
                </div>
                <span className={`relative z-10 text-[10px] md:text-sm font-medium transition-colors ${
                  isActive ? 'text-brand-400 font-bold' : 'text-slate-400 group-hover:text-slate-200'
                }`}>{item.label}</span>
                {/* Desktop: animated underline pill */}
                {isActive && (
                  <motion.div
                    layoutId="nav-active-pill"
                    className="nav-pill hidden md:block"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher lang={lang} setLang={setLang} />
          <Link to="/emergency" className="btn-icon hover-lift-sm bg-red-500/10 border-red-500/20 hover:bg-red-500/20" title="Emergency">
            <AlertTriangle size={18} className="text-red-400" />
          </Link>

          <Link to="/profile" className="btn-icon hover-lift-sm">
            <User size={20} />
          </Link>
          <button onClick={onLogout} className="btn-icon hover-lift-sm bg-red-500/5 border-red-500/15 hover:bg-red-500/15" title="Sign Out">
            <LogOut size={18} className="text-red-400" />
          </button>
        </div>
      </div>
    </nav>
  );
};

// ─── Profile Page ─── PREMIUM REDESIGN ───────────────────────────────────
const BADGES = [
  { id:'explorer',  icon:'🗺️', name:'Explorer',  desc:'Visit 1 place',   req:1,  field:'visitedPlaces'   as const },
  { id:'wanderer',  icon:'🧭', name:'Wanderer',  desc:'Visit 5 places',  req:5,  field:'visitedPlaces'   as const },
  { id:'pilgrim',   icon:'🏛️', name:'Pilgrim',   desc:'Visit 10 places', req:10, field:'visitedPlaces'   as const },
  { id:'legend',    icon:'👑', name:'Legend',    desc:'Visit 20 places', req:20, field:'visitedPlaces'   as const },
  { id:'collector', icon:'❤️', name:'Collector', desc:'Bookmark 3',      req:3,  field:'bookmarkedPlaces' as const },
  { id:'curator',   icon:'⭐', name:'Curator',   desc:'Bookmark 10',     req:10, field:'bookmarkedPlaces' as const },
  { id:'planner',   icon:'🗓️', name:'Planner',   desc:'50+ points',      req:50, field:'visitedPlaces'   as const },
  { id:'nizam',     icon:'🏰', name:'Nizam',     desc:'Visit 15 places', req:15, field:'visitedPlaces'   as const },
];

const LEVELS = [
  { name:'Explorer',   min:0,   max:49,  color:'#94a3b8', emoji:'🌱' },
  { name:'Adventurer', min:50,  max:149, color:'#CDB885', emoji:'🧭' },
  { name:'Legend',     min:150, max:299, color:'#a78bfa', emoji:'⚡' },
  { name:'Nizam',      min:300, max:Infinity, color:'#fbbf24', emoji:'👑' },
];

const QUICK_LINKS = [
  { to:'/explore',      icon:'🧭', label:'Explore',       sub:'Discover places'   },
  { to:'/artisans',     icon:'🏺', label:'Artisan Market', sub:'Local crafts'      },
  { to:'/handicrafts',  icon:'🎨', label:'Handicrafts',   sub:'Cultural art'      },
  { to:'/blog',         icon:'📖', label:'Travel Blog',   sub:'Stories & tips'    },
  { to:'/explorer-hub', icon:'📷', label:'Gallery',       sub:'Photos & stories'  },
  { to:'/events',       icon:'🎪', label:'Events',        sub:'Festivals & more'  },
  { to:'/planner',      icon:'📅', label:'AI Planner',    sub:'Plan your trip'    },
  { to:'/games',        icon:'🎮', label:'Games Hub',     sub:'Heritage fun'      },
  { to:'/emergency',    icon:'🆘', label:'Emergency',     sub:'Help & contacts', danger: true },
];

const ProfilePage = () => {
  const { userState } = useUser();
  const { session }   = useAuth();
  const { lang, setLang } = useLang();
  const [activeList, setActiveList] = useState<'visited' | 'saved' | null>(null);

  const [profile, setProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem(`tt_profile_${session?.email}`) || 'null') || { name: session?.name || '', email: session?.email || '' }; }
    catch { return { name: session?.name || '', email: session?.email || '' }; }
  });
  const [form, setForm]       = useState(profile);
  const [editing, setEditing] = useState(false);

  // Sync state if session changes while component is mounted
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(`tt_profile_${session?.email}`) || 'null');
      const loaded = stored || { name: session?.name || '', email: session?.email || '' };
      setProfile(loaded);
      setForm(loaded);
    } catch {}
  }, [session?.email, session?.name]);

  const pts        = userState.points;
  const curLevel   = LEVELS.find(l => pts >= l.min && pts <= l.max) || LEVELS[0];
  const nextLevel  = LEVELS[LEVELS.indexOf(curLevel) + 1];
  const levelPct   = nextLevel
    ? Math.min(100, Math.round(((pts - curLevel.min) / (nextLevel.min - curLevel.min)) * 100))
    : 100;

  const displayName  = profile.name || session?.name || 'Wanderer';
  const displayEmail = profile.email || session?.email || '';
  const avatar       = displayName[0]?.toUpperCase() || '?';

  const saveProfile = () => {
    localStorage.setItem(`tt_profile_${session?.email}`, JSON.stringify(form));
    setProfile(form);
    setEditing(false);
  };

  const earnedCount = BADGES.filter(b => (userState[b.field] as string[]).length >= b.req).length;

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8 space-y-5 animate-fade-in">

      {/* ── HERO CARD ─────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-white/10"
        style={{ background: 'linear-gradient(135deg,#12101e 0%,#1c1830 50%,#131020 100%)' }}
      >
        {/* decorative glow blobs */}
        <div className="absolute top-[-40px] right-[-40px] w-48 h-48 rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${curLevel.color}30 0%, transparent 70%)` }} />
        <div className="absolute bottom-[-30px] left-[-30px] w-36 h-36 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)' }} />

        <div className="relative p-7">
          {/* top row */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-5">
              {/* Avatar ring */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-black"
                  style={{ background: `linear-gradient(135deg, ${curLevel.color}40, ${curLevel.color}15)`, border: `2px solid ${curLevel.color}60` }}>
                  {avatar}
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-sm border-2 border-dark-bg"
                  style={{ background: curLevel.color + '30' }}>
                  {curLevel.emoji}
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-black text-white tracking-tight">{displayName}</h1>
                <p className="text-[11px] font-black uppercase tracking-[0.3em] mt-0.5" style={{ color: curLevel.color }}>
                  {curLevel.name}
                </p>
                {displayEmail && <p className="text-slate-500 text-xs mt-1">{displayEmail}</p>}
              </div>
            </div>
            <button
              onClick={() => setEditing(e => !e)}
              className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-slate-300 text-xs font-bold hover:border-brand-500/50 hover:text-brand-400 transition-all"
            >
              {editing ? 'Cancel' : '✏️ Edit'}
            </button>
          </div>

          {/* EDIT FORM */}
          <AnimatePresence>
            {editing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mb-5"
              >
                <div className="p-4 rounded-2xl border border-white/8 bg-white/3 space-y-3">
                  <p className="text-[10px] font-black uppercase tracking-widest text-brand-400">Update Profile</p>
                  <input
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Display name"
                    className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-brand-500/60 transition-all"
                  />
                  <input
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="Email (optional)" type="email"
                    className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-brand-500/60 transition-all"
                  />
                  <div className="flex gap-2">
                    <button onClick={saveProfile}
                      className="px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest text-dark-bg transition-all"
                      style={{ background: `linear-gradient(135deg, ${curLevel.color}, ${curLevel.color}aa)` }}>
                      Save Changes
                    </button>
                    <button onClick={() => setEditing(false)}
                      className="px-4 py-2.5 rounded-xl text-xs font-bold border border-white/10 text-slate-400 hover:border-white/20 transition-all">
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: 'Points',    value: pts,                             color: curLevel.color, icon: '⚡', id: 'points' },
              { label: 'Visited',   value: userState.visitedPlaces.length,  color: '#34d399',      icon: '📍', id: 'visited' },
              { label: 'Saved',     value: userState.bookmarkedPlaces.length, color: '#a78bfa',    icon: '❤️', id: 'saved' },
            ].map(s => (
              <motion.div
                key={s.label}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  if (s.id === 'visited') setActiveList('visited');
                  else if (s.id === 'saved') setActiveList('saved');
                }}
                className={`flex flex-col items-center justify-center py-4 rounded-2xl border transition-all ${
                  (s.id === 'visited' || s.id === 'saved') ? 'cursor-pointer hover:border-brand-500/50 bg-white/5' : 'border-white/8 bg-white/3'
                }`}
              >
                <span className="text-lg mb-1">{s.icon}</span>
                <p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p>
                <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-0.5">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* LEVEL PROGRESS BAR */}
          <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
            <div className="flex justify-between items-center text-xs mb-2">
              <span className="font-black text-slate-300">
                {curLevel.emoji} {curLevel.name}
                {nextLevel && <span className="text-slate-500 font-normal"> → {nextLevel.emoji} {nextLevel.name}</span>}
              </span>
              <span className="font-black" style={{ color: curLevel.color }}>
                {nextLevel ? `${pts} / ${nextLevel.min} pts` : 'MAX LEVEL 🏆'}
              </span>
            </div>
            <div className="w-full bg-black/40 rounded-full h-2.5 border border-white/5">
              <motion.div
                initial={{ width: 0 }} animate={{ width: `${levelPct}%` }} transition={{ duration: 1, ease: 'easeOut' }}
                className="h-2.5 rounded-full"
                style={{ background: `linear-gradient(90deg, ${curLevel.color}80, ${curLevel.color})` }}
              />
            </div>
            {nextLevel && (
              <p className="text-[10px] text-slate-600 mt-2 text-right">
                {nextLevel.min - pts} pts to level up
              </p>
            )}
          </div>
        </div>
      </motion.div>

      {/* ── LEVEL ROADMAP ─────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="rounded-3xl border border-white/10 p-6"
        style={{ background: 'linear-gradient(135deg,#12101e,#1c1830)' }}
      >
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-400 mb-5">🗺️ Level Roadmap</p>
        <div className="flex items-center gap-0">
          {LEVELS.map((lv, i) => {
            const reached = pts >= lv.min;
            const isCurrent = lv.name === curLevel.name;
            return (
              <div key={lv.name} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-1.5">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 transition-all ${
                    isCurrent ? 'scale-110 shadow-lg' : ''
                  }`}
                    style={{
                      borderColor: reached ? lv.color : '#ffffff15',
                      background:  reached ? `${lv.color}25` : 'transparent',
                      boxShadow:   isCurrent ? `0 0 20px ${lv.color}50` : 'none',
                    }}>
                    {lv.emoji}
                  </div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-center"
                    style={{ color: reached ? lv.color : '#334155' }}>
                    {lv.name}
                  </p>
                  <p className="text-[8px] text-slate-600">{lv.min}+ pts</p>
                </div>
                {i < LEVELS.length - 1 && (
                  <div className="flex-1 h-[2px] mb-6 mx-1 rounded-full"
                    style={{ background: pts >= LEVELS[i + 1].min ? `${lv.color}60` : '#1e293b' }} />
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* ── BADGES ────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="rounded-3xl border border-white/10 p-6"
        style={{ background: 'linear-gradient(135deg,#12101e,#1c1830)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-400">🎖️ Badges</p>
          <span className="text-[10px] font-black text-slate-500">{earnedCount}/{BADGES.length} earned</span>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {BADGES.map((b, i) => {
            const earned = (userState[b.field] as string[]).length >= b.req;
            return (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.05 * i }}
                whileHover={{ scale: 1.1 }}
                title={`${b.name}: ${b.desc}`}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border text-center transition-all cursor-default ${
                  earned
                    ? 'border-brand-500/40 bg-brand-500/10'
                    : 'border-white/5 bg-white/2 opacity-35'
                }`}
                style={ earned ? { boxShadow: '0 0 16px rgba(205,184,133,0.12)' } : {}}
              >
                <span className={`text-2xl ${earned ? '' : 'grayscale'}`}>{b.icon}</span>
                <p className="text-[9px] font-black text-white leading-tight">{b.name}</p>
              </motion.div>
            );
          })}
        </div>
        {earnedCount === 0 && (
          <p className="text-center text-slate-600 text-xs mt-4">
            Start exploring Telangana to earn your first badge!
          </p>
        )}
      </motion.div>

      {/* ── QUICK LINKS ───────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="rounded-3xl border border-white/10 p-6"
        style={{ background: 'linear-gradient(135deg,#12101e,#1c1830)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-400">🔗 Quick Links</p>
          <div className="flex items-center gap-2">
            <span className="text-slate-500 text-xs">Language</span>
            <LanguageSwitcher lang={lang} setLang={setLang} />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {QUICK_LINKS.map((lnk, i) => (
            <motion.div key={lnk.to} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
              <Link
                to={lnk.to}
                className={`flex flex-col gap-1.5 p-4 rounded-2xl border transition-all group ${
                  lnk.danger
                    ? 'border-red-500/20 bg-red-500/5 hover:border-red-500/40 hover:bg-red-500/10'
                    : 'border-white/8 bg-white/3 hover:border-brand-500/40 hover:bg-brand-500/5'
                }`}
              >
                <span className="text-xl">{lnk.icon}</span>
                <p className={`text-xs font-bold leading-tight ${lnk.danger ? 'text-red-400' : 'text-slate-200 group-hover:text-brand-400'} transition-colors`}>
                  {lnk.label}
                </p>
                <p className="text-[10px] text-slate-600">{lnk.sub}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ── LIST OVERLAY ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {activeList && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setActiveList(null)}
          >
            <motion.div
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-2xl bg-[#0F0D15] border border-white/10 rounded-t-[2.5rem] overflow-hidden flex flex-col max-h-[85vh] shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#0F0D15]/80 backdrop-blur-md z-10">
                <div>
                  <h3 className="text-2xl font-display font-black uppercase text-white tracking-tight">
                    {activeList === 'visited' ? 'Visited Places' : 'Saved Collection'}
                  </h3>
                  <p className="text-[10px] text-brand-500 mt-1 uppercase tracking-[0.3em] font-black">
                    {activeList === 'visited' ? userState.visitedPlaces.length : userState.bookmarkedPlaces.length} Items
                  </p>
                </div>
                <button
                  onClick={() => setActiveList(null)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all border border-white/10"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="overflow-y-auto p-6 space-y-4">
                {(() => {
                  const ids = activeList === 'visited' ? userState.visitedPlaces : userState.bookmarkedPlaces;
                  const filteredPlaces = PLACES.filter(p => ids.includes(p.id));
                  
                  if (filteredPlaces.length === 0) {
                    return (
                      <div className="py-20 text-center flex flex-col items-center gap-4">
                        <div className="text-4xl">🏜️</div>
                        <p className="text-slate-500 font-medium uppercase text-[10px] tracking-widest font-black">Nothing to show here yet!</p>
                      </div>
                    );
                  }

                  return filteredPlaces.map((p, i) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        to={`/place/${p.id}`}
                        onClick={() => setActiveList(null)}
                        className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-500/40 transition-all group overflow-hidden relative"
                      >
                        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-white/10 relative z-10">
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        </div>
                        <div className="flex-grow z-10">
                          <h4 className="font-bold text-white group-hover:text-brand-400 transition-colors uppercase text-sm tracking-wide">{p.name}</h4>
                          <div className="flex items-center gap-1.5 mt-1 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                            <MapPin size={10} className="text-brand-500/50" /> {p.district}
                          </div>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-500 opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100">
                          <CheckCircle2 size={18} />
                        </div>
                      </Link>
                    </motion.div>
                  ));
                })()}
              </div>
              <div className="h-10 shrink-0 bg-gradient-to-t from-[#0F0D15] to-transparent pointer-events-none sticky bottom-0" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

// ─── Animated Routes — no fake progress bar ──────────────────────────────
const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/explore" element={<PageTransition><ExplorePage /></PageTransition>} />
        <Route path="/place/:id" element={<PageTransition><PlaceDetailPage /></PageTransition>} />
        <Route path="/planner" element={<PageTransition><AIPlannerPage /></PageTransition>} />
        <Route path="/culture" element={<PageTransition><CulturePage /></PageTransition>} />
        <Route path="/hotels" element={<PageTransition><HotelsPage /></PageTransition>} />
        <Route path="/food" element={<PageTransition><FoodPage /></PageTransition>} />
        <Route path="/transport" element={<PageTransition><TransportPage /></PageTransition>} />
        <Route path="/events" element={<PageTransition><EventsPage /></PageTransition>} />
        <Route path="/emergency" element={<PageTransition><EmergencyPage /></PageTransition>} />
        <Route path="/artisans" element={<PageTransition><ArtisanPage /></PageTransition>} />
        <Route path="/blog" element={<PageTransition><BlogPage /></PageTransition>} />
        <Route path="/handicrafts" element={<PageTransition><HandicraftsPage /></PageTransition>} />
        <Route path="/explorer-hub" element={<PageTransition><ExplorerHubPage /></PageTransition>} />
        <Route path="/games" element={<PageTransition><GamesPage /></PageTransition>} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/profile" element={<PageTransition><ProfilePage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

// ─── App Root ─────────────────────────────────────────────────────────────
const App = () => {
  // ── Auth ──────────────────────────────────────────────────────────────
  const [session, setSession] = useState<{ name: string; email: string } | null>(() => {
    try { return JSON.parse(localStorage.getItem('tt_session') || 'null'); }
    catch { return null; }
  });

  const handleLogin = (name: string, email: string) => {
    const s = { name, email };
    setSession(s);
    localStorage.setItem('tt_session', JSON.stringify(s));
  };

  const handleLogout = () => {
    setSession(null);
    localStorage.removeItem('tt_session');
  };

  // ── User gamification state ────────────────────────────────────────────
  const [userState, setUserState] = useState<UserState>(() => {
    try {
      const saved = localStorage.getItem(`tt_user_${session?.email}`);
      return saved ? JSON.parse(saved) : { visitedPlaces: [], bookmarkedPlaces: [], points: 0 };
    } catch { return { visitedPlaces: [], bookmarkedPlaces: [], points: 0 }; }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`tt_user_${session?.email}`);
      setUserState(saved ? JSON.parse(saved) : { visitedPlaces: [], bookmarkedPlaces: [], points: 0 });
    } catch {
      setUserState({ visitedPlaces: [], bookmarkedPlaces: [], points: 0 });
    }
  }, [session?.email]);

  const [lang, setLang] = useState<string>(() => (localStorage.getItem('tt_lang')) || 'en');
  useEffect(() => { localStorage.setItem('tt_lang', lang); }, [lang]);

  // Toast state
  const [toasts, setToasts] = useState<Toast[]>([]);
  const showToast = useCallback((msg: string, type: ToastType = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message: msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);
  const removeToast = useCallback((id: number) => setToasts(prev => prev.filter(t => t.id !== id)), []);

  useEffect(() => {
    if (session?.email) {
      localStorage.setItem(`tt_user_${session?.email}`, JSON.stringify(userState));
    }
  }, [userState, session?.email]);

  const visitPlace = (id: string) => {
    setUserState(prev => {
      if (prev.visitedPlaces.includes(id)) return prev;
      showToast('Place marked as visited! +10 pts 🎉', 'success');
      return { ...prev, visitedPlaces: [...prev.visitedPlaces, id], points: prev.points + 10 };
    });
  };

  const toggleBookmark = (id: string) => {
    setUserState(prev => {
      const isBookmarked = prev.bookmarkedPlaces.includes(id);
      showToast(isBookmarked ? 'Bookmark removed' : 'Bookmarked! +5 pts ❤️', isBookmarked ? 'info' : 'success');
      return {
        ...prev,
        bookmarkedPlaces: isBookmarked ? prev.bookmarkedPlaces.filter(b => b !== id) : [...prev.bookmarkedPlaces, id],
        points: isBookmarked ? prev.points : prev.points + 5,
      };
    });
  };

  const addPoints = (pts: number) => {
    setUserState(prev => {
      showToast(`Won +${pts} XP! 🏆`, 'success');
      return { ...prev, points: prev.points + pts };
    });
  };

  return (
    <AuthContext.Provider value={{ session, logout: handleLogout }}>
      <LangContext.Provider value={{ lang, setLang }}>
        <ToastContext.Provider value={{ showToast }}>
          <UserContext.Provider value={{ userState, visitPlace, toggleBookmark, addPoints }}>
            <Router>
              <div className="min-h-screen bg-dark-bg text-slate-100 flex flex-col font-sans relative overflow-x-hidden">
                <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
                  <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-500/20 blur-[120px] rounded-full" />
                  <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-900/30 blur-[120px] rounded-full" />
                </div>

                {!session ? (
                  <AnimatePresence>
                    <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <LoginPage onLogin={handleLogin} />
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <>
                    <Navigation onLogout={handleLogout} />
                    <main className="flex-grow z-10 pb-20 md:pb-0 md:pt-16">
                      <AnimatedRoutes />
                    </main>
                    <ChatbotOverlay />
                  </>
                )}
                <ToastContainer toasts={toasts} onRemove={removeToast} />
              </div>
            </Router>
          </UserContext.Provider>
        </ToastContext.Provider>
      </LangContext.Provider>
    </AuthContext.Provider>
  );
};

export default App;
