// @ts-nocheck  — react-leaflet types vary by version; suppressed for compatibility
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Link } from 'react-router-dom';
import type { Place } from '../data';

// ── Fix broken Leaflet default icon paths in Vite builds ──────
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:       'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// ── Colour-coded diamond pins per category ────────────────────
const CATEGORY_COLORS: Record<string, string> = {
  Temples:  '#FFC570',
  Heritage: '#CDB885',
  Nature:   '#a5c89e',
  Food:     '#ef4444',
  Festivals:'#ec4899',
  Market:   '#818cf8',
};

const createPin = (category: string) =>
  L.divIcon({
    className: '',
    html: `<div style="
      width:20px;height:20px;
      background:${CATEGORY_COLORS[category] || '#CDB885'};
      border:2.5px solid rgba(255,255,255,0.8);
      border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      box-shadow:0 0 12px ${CATEGORY_COLORS[category] || '#CDB885'}99;
    "></div>`,
    iconSize:   [20, 20],
    iconAnchor: [10, 20],
    popupAnchor:[0, -22],
  });

// ── Legend ────────────────────────────────────────────────────
const LEGEND = Object.entries(CATEGORY_COLORS);

// ── MapView Component ─────────────────────────────────────────
interface MapViewProps { places: Place[] }

const MapView = ({ places }: MapViewProps) => (
  <div className="flex flex-col lg:flex-row gap-6 w-full">

    {/* ── Leaflet Map ─────────────────────────────────────── */}
    <div className="flex-1 rounded-2xl overflow-hidden border border-dark-border shadow-2xl relative bg-dark-card"
         style={{ minHeight: 560 }}>
      <MapContainer
        center={[17.9, 79.4]}
        zoom={7}
        style={{ height: '560px', width: '100%' }}
        scrollWheelZoom
      >
        {/* Dark CartoDB tile layer — no API key needed */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
        />

        {/* One marker per place */}
        {places.map(place => (
          <Marker key={place.id} position={[place.lat, place.lng]} icon={createPin(place.category)}>
            <Popup>
              <div style={{ width: 180, fontFamily: 'sans-serif' }}>
                <img
                  src={place.image} alt={place.name}
                  style={{ width:'100%', height:80, objectFit:'cover', borderRadius:8, marginBottom:6 }}
                  onError={e => (e.currentTarget.src = 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&q=80&w=200')}
                />
                <p style={{ fontWeight:700, fontSize:13, margin:'0 0 2px', color:'#f1f5f9' }}>{place.name}</p>
                <p style={{ fontSize:11, color:'#CDB885', margin:'0 0 4px', fontWeight:600 }}>{place.district}</p>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'#94a3b8', marginBottom:8 }}>
                  <span>⭐ {place.rating}</span><span>{place.entryFee}</span>
                </div>
                <a
                  href={`/place/${place.id}`}
                  style={{ display:'block', textAlign:'center', background:'linear-gradient(90deg,#CDB885,#FFC570)',
                    color:'#1e1509', borderRadius:6, padding:'5px 8px', fontSize:11, fontWeight:700,
                    textDecoration:'none' }}
                >
                  View Details →
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Category legend overlay */}
      <div style={{ position:'absolute', top:16, right:16, zIndex:1000,
        background:'rgba(20,14,7,0.88)', backdropFilter:'blur(8px)',
        border:'1px solid #3d2d18', borderRadius:12, padding:'10px 14px' }}>
        <p style={{ fontSize:10, fontWeight:700, color:'#CDB885', textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:8 }}>
          Category Legend
        </p>
        {LEGEND.map(([cat, color]) => (
          <div key={cat} style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
            <div style={{ width:10, height:10, borderRadius:'50%', background:color, border:'1.5px solid rgba(255,255,255,0.5)', flexShrink:0 }} />
            <span style={{ fontSize:11, color:'#cbd5e1' }}>{cat}</span>
          </div>
        ))}
      </div>

      {/* Location count badge */}
      <div style={{ position:'absolute', top:16, left:16, zIndex:1000,
        background:'rgba(20,14,7,0.88)', backdropFilter:'blur(8px)',
        border:'1px solid #CDB885', borderRadius:10, padding:'6px 12px' }}>
        <p style={{ fontSize:11, fontWeight:700, color:'#CDB885', margin:0 }}>📍 {places.length} locations</p>
      </div>
    </div>

    {/* ── Scrollable Sidebar ───────────────────────────────── */}
    <div className="w-full lg:w-[300px] flex flex-col gap-2 max-h-[560px] overflow-y-auto">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1 mb-1">
        Places on Map · {places.length}
      </p>
      {places.length > 0 ? places.map(place => (
        <Link key={place.id} to={`/place/${place.id}`}
          className="flex gap-3 items-center glass-card p-3 rounded-xl border border-dark-border hover:border-brand-500/50 hover:-translate-y-0.5 transition-all group">
          <img src={place.image} alt={place.name}
            className="w-14 h-14 rounded-lg object-cover shrink-0"
            onError={e => (e.currentTarget.src = 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&q=80&w=100')}
          />
          <div className="min-w-0">
            <h4 className="font-bold text-sm text-slate-100 group-hover:text-brand-400 transition-colors truncate">{place.name}</h4>
            <p className="text-xs text-brand-500 mt-0.5 font-semibold">{place.district}</p>
            <p className="text-xs text-slate-500 mt-0.5">
              <span style={{ color: CATEGORY_COLORS[place.category] || '#CDB885' }}>●</span>
              {' '}{place.category} · ⭐ {place.rating}
            </p>
          </div>
        </Link>
      )) : (
        <div className="glass rounded-xl p-6 text-center text-slate-500 border border-dashed border-dark-border">
          No places match your filters.
        </div>
      )}
    </div>
  </div>
);

export default MapView;
