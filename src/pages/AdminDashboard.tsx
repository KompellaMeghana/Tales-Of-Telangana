import { PLACES } from '../data';
import { Link } from 'react-router-dom';
import { Users, MapPin, Database, Calendar, Eye, Trash2, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const categories = ['Temples', 'Heritage', 'Nature', 'Food', 'Festivals', 'Market'];

  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-200">
      {/* Header */}
      <header className="bg-[#1e293b] border-b border-slate-700 p-4 sticky top-0 z-50">
        <div className="max-w-screen-2xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-brand-500 p-2 rounded-lg text-white"><Database size={20} /></div>
            <h1 className="text-xl font-bold font-display text-white">Tales of Telangana <span className="text-brand-400 font-normal">Admin</span></h1>
          </div>
          <Link to="/" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">← Exit to App</Link>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto p-4 md:p-8 space-y-8 animate-fade-in">

        {/* Overview Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Places', value: PLACES.length, icon: <MapPin size={28} />, color: 'text-brand-400 bg-brand-500/20' },
            { label: 'Districts Covered', value: [...new Set(PLACES.map(p => p.district))].length, icon: <Database size={28} />, color: 'text-brand-300 bg-brand-900/30' },
            { label: 'Categories', value: categories.length, icon: <Calendar size={28} />, color: 'text-orange-400 bg-orange-500/20' },
            { label: 'Popular Places', value: PLACES.filter(p => p.isPopular).length, icon: <TrendingUp size={28} />, color: 'text-emerald-400 bg-emerald-500/20' },
          ].map(card => (
            <div key={card.label} className="bg-[#1e293b] border border-slate-700/50 p-6 rounded-2xl flex items-center justify-between shadow-lg">
              <div>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{card.label}</p>
                <h3 className="text-4xl font-display font-bold text-white">{card.value}</h3>
              </div>
              <div className={`p-4 rounded-xl ${card.color}`}>{card.icon}</div>
            </div>
          ))}
        </section>

        {/* Category Breakdown */}
        <section className="bg-[#1e293b] border border-slate-700/50 rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <TrendingUp size={20} className="text-brand-400" /> Category Breakdown
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(cat => {
              const count = PLACES.filter(p => p.category === cat).length;
              const percent = Math.round((count / PLACES.length) * 100);
              return (
                <div key={cat} className="bg-[#0f172a] rounded-xl p-4 text-center border border-slate-700">
                  <p className="text-2xl font-bold text-white">{count}</p>
                  <p className="text-xs text-slate-400 mt-1 font-semibold">{cat}</p>
                  <div className="mt-2 w-full bg-slate-800 rounded-full h-1.5">
                    <div className="bg-brand-500 h-1.5 rounded-full" style={{ width: `${percent}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Data Table + Side Panel */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-[#1e293b] border border-slate-700/50 rounded-2xl overflow-hidden shadow-lg flex flex-col h-[520px]">
            <div className="p-6 border-b border-slate-700 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white flex items-center gap-2"><MapPin size={20} className="text-brand-400" /> All Places ({PLACES.length})</h2>
            </div>
            <div className="overflow-y-auto flex-1">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#0f172a]/80 sticky top-0 backdrop-blur-md z-10">
                  <tr>
                    <th className="p-4 text-xs font-bold text-slate-400 uppercase">Name</th>
                    <th className="p-4 text-xs font-bold text-slate-400 uppercase">District</th>
                    <th className="p-4 text-xs font-bold text-slate-400 uppercase">Category</th>
                    <th className="p-4 text-xs font-bold text-slate-400 uppercase">Rating</th>
                    <th className="p-4 text-xs font-bold text-slate-400 uppercase text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {PLACES.map(place => (
                    <tr key={place.id} className="hover:bg-white/5 transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={place.image} alt={place.name} className="w-10 h-10 rounded-lg object-cover border border-slate-600 shrink-0"
                            onError={e => (e.currentTarget.src = 'https://images.unsplash.com/photo-1583309219338-a582f1db9a77?auto=format&fit=crop&q=80&w=60')} />
                          <div>
                            <p className="font-bold text-sm text-slate-200">{place.name}</p>
                            {place.isPopular && <span className="text-[10px] text-brand-400 font-bold">⭐ Popular</span>}
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-sm text-slate-400">{place.district}</td>
                      <td className="p-4 text-sm">
                        <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-xs border border-slate-700">{place.category}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-yellow-400 font-bold text-sm">⭐ {place.rating}</span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link to={`/place/${place.id}`} className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded">
                            <Eye size={16} />
                          </Link>
                          <button className="p-1.5 text-red-400 hover:text-white hover:bg-red-600 rounded">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            <div className="bg-[#1e293b] border border-slate-700/50 rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-4"><Users size={18} className="text-emerald-400" /> Districts Summary</h2>
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {[...new Set(PLACES.map(p => p.district))].map(d => (
                  <div key={d} className="flex justify-between items-center bg-[#0f172a] px-3 py-2 rounded-lg border border-slate-700">
                    <p className="text-sm text-slate-200 font-semibold">{d}</p>
                    <span className="text-xs text-brand-400 font-bold">{PLACES.filter(p => p.district === d).length} places</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-brand-900/40 to-brand-800/20 border border-brand-500/20 rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-bold text-white mb-4">Quick Info</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-slate-400">Avg Rating</span><span className="text-brand-400 font-bold">{(PLACES.reduce((s,p) => s + p.rating, 0) / PLACES.length).toFixed(1)} ⭐</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Free Entry</span><span className="text-brand-400 font-bold">{PLACES.filter(p => p.entryFee === 'Free').length} places</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Top District</span><span className="text-brand-400 font-bold">Hyderabad</span></div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default AdminDashboard;
