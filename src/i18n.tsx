import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// All 22 scheduled Indian languages + English + common regional ones
export const INDIAN_LANGUAGES = [
  { code: 'en',  name: 'English',    native: 'English',       flag: '🇬🇧' },
  { code: 'hi',  name: 'Hindi',      native: 'हिन्दी',        flag: '🇮🇳' },
  { code: 'te',  name: 'Telugu',     native: 'తెలుగు',        flag: '🇮🇳' },
  { code: 'ta',  name: 'Tamil',      native: 'தமிழ்',          flag: '🇮🇳' },
  { code: 'kn',  name: 'Kannada',    native: 'ಕನ್ನಡ',         flag: '🇮🇳' },
  { code: 'ml',  name: 'Malayalam',  native: 'മലയാളം',         flag: '🇮🇳' },
  { code: 'bn',  name: 'Bengali',    native: 'বাংলা',           flag: '🇮🇳' },
  { code: 'gu',  name: 'Gujarati',   native: 'ગુજરાતી',         flag: '🇮🇳' },
  { code: 'mr',  name: 'Marathi',    native: 'मराठी',           flag: '🇮🇳' },
  { code: 'pa',  name: 'Punjabi',    native: 'ਪੰਜਾਬੀ',         flag: '🇮🇳' },
  { code: 'or',  name: 'Odia',       native: 'ଓଡ଼ିଆ',           flag: '🇮🇳' },
  { code: 'ur',  name: 'Urdu',       native: 'اردو',             flag: '🇮🇳' },
  { code: 'as',  name: 'Assamese',   native: 'অসমীয়া',         flag: '🇮🇳' },
  { code: 'sa',  name: 'Sanskrit',   native: 'संस्कृतम्',        flag: '🇮🇳' },
  { code: 'kok', name: 'Konkani',    native: 'कोंकणी',          flag: '🇮🇳' },
  { code: 'ne',  name: 'Nepali',     native: 'नेपाली',          flag: '🇮🇳' },
  { code: 'sd',  name: 'Sindhi',     native: 'سنڌي',            flag: '🇮🇳' },
  { code: 'mai', name: 'Maithili',   native: 'मैथिली',          flag: '🇮🇳' },
  { code: 'doi', name: 'Dogri',      native: 'डोगरी',           flag: '🇮🇳' },
  { code: 'ks',  name: 'Kashmiri',   native: 'کٲشُر',           flag: '🇮🇳' },
  { code: 'mni', name: 'Manipuri',   native: 'মৈতৈলোন্',       flag: '🇮🇳' },
  { code: 'sat', name: 'Santali',    native: 'ᱥᱟᱱᱛᱟᱲᱤ',        flag: '🇮🇳' },
];

export type LangCode = string;

// Lookup: code → language info
export const getLang = (code: string) =>
  INDIAN_LANGUAGES.find(l => l.code === code) || INDIAN_LANGUAGES[0];

// Declare global function from index.html
declare global {
  interface Window {
    switchGoogleTranslateLang: (lang: string) => void;
  }
}

// ─── Language Switcher Widget ─────────────────────────────────────────────────
export function LanguageSwitcher({ lang, setLang }: { lang: string; setLang: (l: string) => void }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  const current = getLang(lang);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filtered = INDIAN_LANGUAGES.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.native.toLowerCase().includes(search.toLowerCase())
  );

  const choose = (code: string) => {
    setLang(code);
    setOpen(false);
    setSearch('');
    if (code === 'en') {
      // Wipe the googtrans cookie so GT doesn't re-apply the old language on reload
      const domains = [location.hostname, '.' + location.hostname, ''];
      const paths = ['/', location.pathname];
      domains.forEach(d => {
        paths.forEach(p => {
          document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${p}${d ? `; domain=${d}` : ''};`;
        });
      });
      window.location.reload();
    } else {
      window.switchGoogleTranslateLang?.(code);
    }
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-dark-card border border-dark-border text-slate-300 text-sm font-medium hover:border-brand-500/50 transition-colors min-w-[110px]"
      >
        <span className="text-base">{current.flag}</span>
        <span className="truncate">{current.native}</span>
        <ChevronDown size={14} className={`ml-auto transition-transform shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 mt-2 glass rounded-2xl border border-dark-border shadow-2xl z-[500] w-64"
          >
            {/* Search */}
            <div className="p-3 border-b border-dark-border">
              <input
                autoFocus
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search language…"
                className="w-full px-3 py-2 bg-dark-bg rounded-xl border border-dark-border text-white text-sm placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>
            {/* Language List */}
            <div className="max-h-64 overflow-y-auto custom-scrollbar py-1">
              {filtered.length === 0 && (
                <p className="text-slate-500 text-sm text-center py-4">No language found</p>
              )}
              {filtered.map(l => (
                <button
                  key={l.code}
                  onClick={() => choose(l.code)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-white/5 transition-colors ${lang === l.code ? 'text-brand-400' : 'text-slate-300'}`}
                >
                  <span className="text-base w-6 text-center">{l.flag}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium">{l.native}</div>
                    <div className="text-xs text-slate-500">{l.name}</div>
                  </div>
                  {lang === l.code && <Check size={14} className="text-brand-500 shrink-0" />}
                </button>
              ))}
            </div>
            {/* Footer note */}
            <div className="px-4 py-2.5 border-t border-dark-border flex items-center gap-2">
              <Globe size={13} className="text-slate-500 shrink-0" />
              <p className="text-[11px] text-slate-500">Powered by Google Translate</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default LanguageSwitcher;
