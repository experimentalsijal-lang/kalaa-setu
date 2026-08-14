import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  MapPin,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Music,
  CheckCircle2,
  Users
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CULTURAL_HERITAGE_ENTRIES } from '../data/mockData';

export const CultureView: React.FC = () => {
  const { setSelectedHeritageId, setCurrentView } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Traditional Dance', 'Musical Instruments', 'Traditional Music', 'Exhibition', 'Cultural Festival'];

  const filteredEntries = CULTURAL_HERITAGE_ENTRIES.filter(entry => {
    if (selectedCategory !== 'All' && entry.category !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match = (
        entry.nameEnglish +
        ' ' +
        entry.nameNepali +
        ' ' +
        entry.community +
        ' ' +
        entry.region +
        ' ' +
        entry.summary
      ).toLowerCase();
      if (!match.includes(q)) return false;
    }
    return true;
  });

  const handleSelectEntry = (id: string) => {
    setSelectedHeritageId(id);
    setCurrentView('heritage-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="bg-[#FAF4EB] rounded-3xl p-6 sm:p-10 border border-amber-200/80 shadow-xs relative overflow-hidden">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-200/70 text-amber-950 border border-amber-300 text-xs font-bold mb-3">
              <BookOpen className="w-3.5 h-3.5 text-amber-800" />
              <span>Living Cultural Knowledge & Context</span>
            </div>
            <h1 className="font-serif font-extrabold text-3xl sm:text-4xl text-stone-900 leading-tight">
              Nepali Intangible Cultural Heritage
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
              Explore authentic documentation, community origins, etiquette guides, and sacred symbolism behind Nepal’s traditional performing arts, instruments, and festivals.
            </p>
          </div>

          {/* Search bar */}
          <div className="mt-6 max-w-xl relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search traditions (e.g. Charya, Sarangi, Mithila, Dhime, Deuda)..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-stone-300 rounded-xl text-xs sm:text-sm text-stone-800 focus:outline-hidden focus:ring-2 focus:ring-amber-500/50 shadow-2xs"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="mt-4 flex items-center gap-1.5 flex-wrap text-xs">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-red-800 text-white shadow-xs'
                    : 'bg-white text-stone-700 hover:bg-amber-100 border border-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Entries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEntries.map(entry => (
            <div
              key={entry.id}
              onClick={() => handleSelectEntry(entry.id)}
              className="bg-white rounded-2xl border border-stone-200/90 shadow-2xs hover:shadow-xl hover:border-amber-400/80 transition-all overflow-hidden flex flex-col justify-between cursor-pointer group"
            >
              <div>
                {/* Image */}
                <div className="aspect-16/10 bg-stone-100 relative overflow-hidden">
                  <img
                    src={entry.image}
                    alt={entry.nameEnglish}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-xs text-amber-300 text-[11px] font-bold">
                    {entry.category}
                  </div>
                  {entry.isVerified && (
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-emerald-900/80 backdrop-blur-xs text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verified Archive</span>
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className="p-5">
                  <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-red-800 transition-colors">
                    {entry.nameEnglish}
                  </h3>
                  <p className="font-serif font-semibold text-sm text-amber-900 mt-0.5">
                    {entry.nameNepali}
                  </p>

                  <div className="mt-2.5 text-xs text-stone-500 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-red-700 shrink-0" />
                      <span className="truncate">{entry.region}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <span className="truncate">{entry.community}</span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 mt-3 line-clamp-3 leading-relaxed">
                    {entry.summary}
                  </p>

                  {/* Elements preview */}
                  <div className="mt-3 flex items-center gap-1 flex-wrap">
                    {entry.instrumentsOrElements.slice(0, 3).map((inst, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2 py-0.5 bg-stone-100 text-stone-700 rounded-md border border-stone-200"
                      >
                        {inst}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-5 pt-0">
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-red-800 group-hover:text-red-900">
                  <span>Explore Cultural Context</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
