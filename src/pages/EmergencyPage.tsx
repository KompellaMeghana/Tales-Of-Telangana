import { useState } from 'react';
import { Phone, AlertTriangle, Hospital, ShieldAlert, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';

const EMERGENCY_CONTACTS = [
  { district:'Hyderabad', police:'040-27852425', hospital:'Osmania General: 040-24600273', tourist:'1800-599-0019' },
  { district:'Warangal', police:'0870-2501111', hospital:'MGM Hospital: 0870-2459211', tourist:'1800-599-0019' },
  { district:'Karimnagar', police:'0878-2244333', hospital:'Dist Hospital: 0878-2241025', tourist:'1800-599-0019' },
  { district:'Nizamabad', police:'08462-222424', hospital:'Govt Hospital: 08462-221141', tourist:'1800-599-0019' },
  { district:'Khammam', police:'08742-222333', hospital:'Dist Hospital: 08742-222666', tourist:'1800-599-0019' },
  { district:'Nalgonda', police:'08682-222333', hospital:'Dist Hospital: 08682-222222', tourist:'1800-599-0019' },
  { district:'Adilabad', police:'08732-222100', hospital:'Dist Hospital: 08732-222999', tourist:'1800-599-0019' },
  { district:'Mahbubnagar', police:'08542-222100', hospital:'Dist Hospital: 08542-222333', tourist:'1800-599-0019' },
];

const NATIONAL = [
  { label:'Police', number:'100', icon:<ShieldAlert size={22}/>, color:'bg-blue-500' },
  { label:'Ambulance', number:'108', icon:<Hospital size={22}/>, color:'bg-red-500' },
  { label:'Fire', number:'101', icon:<AlertTriangle size={22}/>, color:'bg-orange-500' },
  { label:'Women Helpline', number:'181', icon:<Phone size={22}/>, color:'bg-pink-500' },
  { label:'Tourist Helpline', number:'1800-599-0019', icon:<MapPin size={22}/>, color:'bg-brand-500' },
  { label:'Emergency SOS', number:'112', icon:<AlertTriangle size={22}/>, color:'bg-red-600' },
];

const SAFETY_TIPS = [
  'Keep copies of your ID and travel documents',
  'Share your itinerary with someone trusted',
  'Note the nearest hospital to each destination',
  'Carry cash for remote areas with poor connectivity',
  'Respect local customs at temples and tribal areas',
  'Do not trek alone in forest areas after dusk',
];

export default function EmergencyPage() {
  const [expanded, setExpanded] = useState<string|null>(null);

  return (
    <div className="animate-fade-in min-h-screen">
      {/* Hero */}
      <div className="relative bg-gradient-to-b from-red-950/60 to-dark-bg pt-8 pb-6 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-red-500/50 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle size={28} className="text-red-400"/>
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">Emergency Assistance</h1>
          <p className="text-slate-400 text-sm">Quick access to emergency contacts across Telangana. Stay safe while exploring.</p>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 py-8 space-y-8">
        {/* SOS Button */}
        <div className="flex justify-center">
          <motion.a
            href="tel:112"
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center gap-2 w-40 h-40 rounded-full bg-gradient-to-br from-red-600 to-red-800 border-4 border-red-400/50 text-white font-bold text-xl shadow-[0_0_40px_rgba(239,68,68,0.5)] hover:shadow-[0_0_60px_rgba(239,68,68,0.7)] transition-all justify-center"
          >
            <Phone size={36}/>
            <span>SOS</span>
            <span className="text-sm font-normal opacity-80">Call 112</span>
          </motion.a>
        </div>

        {/* National Numbers */}
        <section>
          <h2 className="text-xl font-bold mb-4 text-white">📞 National Emergency Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {NATIONAL.map(n => (
              <a key={n.number} href={`tel:${n.number}`}
                className="glass rounded-2xl p-4 flex items-center gap-4 hover:border-red-500/30 transition-all group hover-lift-sm">
                <div className={`${n.color} w-11 h-11 rounded-full flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform`}>
                  {n.icon}
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">{n.label}</p>
                  <p className="text-xl font-bold text-white">{n.number}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* District Contacts */}
        <section>
          <h2 className="text-xl font-bold mb-4 text-white">📍 District Emergency Contacts</h2>
          <div className="space-y-2">
            {EMERGENCY_CONTACTS.map(d => (
              <div key={d.district} className="glass rounded-2xl overflow-hidden">
                <button onClick={()=>setExpanded(expanded===d.district?null:d.district)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors">
                  <span className="font-bold text-white flex items-center gap-2">
                    <MapPin size={16} className="text-brand-500"/>{d.district}
                  </span>
                  {expanded===d.district ? <ChevronUp size={18} className="text-slate-400"/> : <ChevronDown size={18} className="text-slate-400"/>}
                </button>
                {expanded===d.district && (
                  <div className="px-4 pb-4 grid grid-cols-1 md:grid-cols-3 gap-3 border-t border-dark-border/50 pt-4">
                    <a href={`tel:${d.police}`} className="flex items-center gap-3 bg-blue-500/10 border border-blue-500/20 rounded-xl p-3 hover:bg-blue-500/20 transition-colors">
                      <ShieldAlert size={16} className="text-blue-400 shrink-0"/>
                      <div><p className="text-xs text-blue-300 font-medium">Police</p><p className="text-white text-sm font-bold">{d.police}</p></div>
                    </a>
                    <a href={`tel:${d.hospital.split(':')[1]?.trim()}`} className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-xl p-3 hover:bg-red-500/20 transition-colors">
                      <Hospital size={16} className="text-red-400 shrink-0"/>
                      <div><p className="text-xs text-red-300 font-medium">Hospital</p><p className="text-white text-sm font-bold">{d.hospital}</p></div>
                    </a>
                    <a href={`tel:${d.tourist}`} className="flex items-center gap-3 bg-brand-500/10 border border-brand-500/20 rounded-xl p-3 hover:bg-brand-500/20 transition-colors">
                      <MapPin size={16} className="text-brand-400 shrink-0"/>
                      <div><p className="text-xs text-brand-300 font-medium">Tourist Helpline</p><p className="text-white text-sm font-bold">{d.tourist}</p></div>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Safety Tips */}
        <section className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4 text-white">🛡️ Safety Tips for Telangana Travel</h2>
          <ul className="space-y-3">
            {SAFETY_TIPS.map((t,i) => (
              <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                <span className="w-5 h-5 rounded-full bg-brand-500/20 border border-brand-500/30 text-brand-400 text-xs font-bold flex items-center justify-center mt-0.5 shrink-0">{i+1}</span>
                {t}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
