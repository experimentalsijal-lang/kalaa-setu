import React from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Users,
  Music,
  Calendar,
  Sparkles,
  Info,
  CheckCircle2,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CULTURAL_HERITAGE_ENTRIES } from '../data/mockData';
import { EventCard } from '../components/EventCard';

export const CultureDetailView: React.FC = () => {
  const { selectedHeritageId, setCurrentView, setSelectedEventId, activities } = useApp();

  const entry = CULTURAL_HERITAGE_ENTRIES.find(e => e.id === selectedHeritageId) || CULTURAL_HERITAGE_ENTRIES[0];

  const relatedEvents = activities.filter(a =>
    entry.relatedActivityIds?.includes(a.id) || a.category === entry.category
  );

  return (
    <div className="min-h-screen bg-[#FBF9F5] py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back navigation */}
        <button
          onClick={() => setCurrentView('culture')}
          className="flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-stone-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Cultural Knowledge Archive</span>
        </button>

        {/* Hero Card */}
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="relative aspect-21/9 w-full bg-stone-900">
            <img
              src={entry.image}
              alt={entry.nameEnglish}
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold px-3 py-1 bg-amber-500 text-stone-950 rounded-full shadow-xs">
                  {entry.category}
                </span>
                {entry.isVerified && (
                  <span className="text-xs font-bold px-3 py-1 bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Living Heritage</span>
                  </span>
                )}
              </div>

              <h1 className="font-serif font-extrabold text-2xl sm:text-4xl text-white">
                {entry.nameEnglish}
              </h1>
              <p className="font-serif text-lg sm:text-xl text-amber-300 font-semibold">
                {entry.nameNepali}
              </p>
            </div>
          </div>

          {/* Key metadata grid */}
          <div className="p-6 sm:p-8 bg-[#FAF6F0] border-b border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              <div>
                <span className="text-stone-400 font-semibold uppercase tracking-wider block text-[10px]">
                  Geographic Region
                </span>
                <span className="font-bold text-stone-900 text-sm">{entry.region}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
              <div>
                <span className="text-stone-400 font-semibold uppercase tracking-wider block text-[10px]">
                  Custodian Community
                </span>
                <span className="font-bold text-stone-900 text-sm">{entry.community}</span>
              </div>
            </div>
          </div>

          {/* Deep Context Body */}
          <div className="p-6 sm:p-8 space-y-8 text-sm text-stone-700 leading-relaxed">
            {/* Introduction */}
            <div>
              <h2 className="font-serif font-bold text-xl text-stone-900 mb-2">Introduction</h2>
              <p className="text-stone-600 leading-relaxed">{entry.summary}</p>
            </div>

            {/* Detailed Context */}
            <div>
              <h2 className="font-serif font-bold text-xl text-stone-900 mb-2">Cultural Context & History</h2>
              <p className="text-stone-600 leading-relaxed">{entry.detailedContext}</p>
            </div>

            {/* Cultural Significance */}
            <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80 space-y-2">
              <h3 className="font-serif font-bold text-base text-amber-950 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-700" />
                <span>Sacred & Social Significance</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {entry.culturalSignificance}
              </p>
            </div>

            {/* Instruments & Ritual Elements */}
            <div>
              <h2 className="font-serif font-bold text-xl text-stone-900 mb-3 flex items-center gap-2">
                <Music className="w-5 h-5 text-amber-700" />
                <span>Associated Instruments, Attire & Ritual Elements</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {entry.instrumentsOrElements.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-stone-800 flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-amber-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Etiquette & Visitor Guidelines */}
            {entry.etiquette && entry.etiquette.length > 0 && (
              <div className="p-5 rounded-2xl bg-stone-100 border border-stone-200 space-y-3">
                <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                  <Info className="w-4 h-4 text-blue-700" />
                  <span>Cultural Etiquette & Visitor Guidelines</span>
                </h3>
                <ul className="space-y-1.5 text-xs text-stone-700">
                  {entry.etiquette.map((guide, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{guide}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Verified Source Attribution */}
            <div className="pt-4 border-t border-stone-200 flex items-center justify-between text-xs text-stone-500">
              <span>Authority: <strong>{entry.sourceAuthority}</strong></span>
              <span className="text-emerald-700 font-semibold">Verified Archive</span>
            </div>
          </div>
        </div>

        {/* Related Upcoming Activities & Masterclasses */}
        {relatedEvents.length > 0 && (
          <div className="space-y-4">
            <h2 className="font-serif font-bold text-2xl text-stone-900">
              Experience this Tradition in Person
            </h2>
            <p className="text-xs text-stone-600">
              Active workshops, performances, and casting calls related to {entry.nameEnglish}.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedEvents.slice(0, 2).map(act => (
                <EventCard key={act.id} activity={act} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
