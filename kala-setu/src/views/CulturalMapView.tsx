import React, { useState } from 'react';
import {
  MapPin,
  Calendar,
  Clock,
  Music,
  Users,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Compass,
  Layers,
  Filter
} from 'lucide-react';
import { CulturalActivity } from '../types';
import { useApp } from '../context/AppContext';

interface CulturalMapViewProps {
  activities: CulturalActivity[];
}

export const CulturalMapView: React.FC<CulturalMapViewProps> = ({ activities }) => {
  const { setSelectedEventId, setCurrentView } = useApp();
  const [selectedActivity, setSelectedActivity] = useState<CulturalActivity | null>(activities[0] || null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');

  // Geographic region coordinates calibration for visual representation
  const getMapPosition = (coords: { lat: number; lng: number }) => {
    // Nepal approximate boundary bounding box:
    // Min Lat: 26.3, Max Lat: 30.5
    // Min Lng: 80.0, Max Lng: 88.2
    const minLat = 26.3;
    const maxLat = 30.2;
    const minLng = 80.0;
    const maxLng = 88.2;

    const xPercent = ((coords.lng - minLng) / (maxLng - minLng)) * 100;
    const yPercent = (1 - (coords.lat - minLat) / (maxLat - minLat)) * 100;

    return {
      left: `${Math.min(92, Math.max(8, xPercent))}%`,
      top: `${Math.min(88, Math.max(12, yPercent))}%`
    };
  };

  const filteredMapActivities = activities.filter(act => {
    if (activeCategoryFilter !== 'All' && act.category !== activeCategoryFilter) {
      return false;
    }
    return true;
  });

  const handleSelectPin = (act: CulturalActivity) => {
    setSelectedActivity(act);
  };

  const handleOpenDetail = (id: string) => {
    setSelectedEventId(id);
    setCurrentView('event-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden p-5 sm:p-6 space-y-6">
      {/* Map Control Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2 text-red-800 font-bold text-xs uppercase">
            <Compass className="w-4 h-4" />
            <span>Geographic Cultural Opportunity Map</span>
          </div>
          <h2 className="font-serif font-bold text-xl text-stone-900 mt-0.5">
            Interactive Cultural Geography of Nepal
          </h2>
        </div>

        {/* Quick Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
          {['All', 'Traditional Dance', 'Musical Instruments', 'Cultural Festival', 'Exhibition'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategoryFilter(cat)}
              className={`px-3 py-1 rounded-full font-bold transition-all cursor-pointer ${
                activeCategoryFilter === cat
                  ? 'bg-stone-900 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Nepal Map Canvas */}
      <div className="relative aspect-16/9 w-full bg-gradient-to-br from-[#ECE5D8] via-[#E2D9C8] to-[#DDD2BD] rounded-2xl border border-stone-300/80 overflow-hidden shadow-inner flex items-center justify-center p-4">
        {/* Stylized Himalayan Mountain range line drawing in background */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#8b5e34_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Geographic Region Labels */}
        <div className="absolute top-4 left-6 text-[11px] font-bold text-stone-700/60 uppercase tracking-widest pointer-events-none">
          Himalayan Mountain Range & Passes
        </div>
        <div className="absolute top-1/4 left-1/5 text-[11px] font-semibold text-stone-600/50 pointer-events-none">
          Karnali & Sudurpashchim
        </div>
        <div className="absolute top-1/3 left-1/2 text-[11px] font-semibold text-stone-600/50 pointer-events-none">
          Gandaki (Annapurna / Pokhara)
        </div>
        <div className="absolute top-1/2 left-3/5 text-[11px] font-semibold text-stone-600/50 pointer-events-none">
          Kathmandu Valley (Patan • Bhaktapur)
        </div>
        <div className="absolute bottom-6 right-1/4 text-[11px] font-semibold text-stone-600/50 pointer-events-none">
          Madhesh (Mithila / Janakpur) & Koshi
        </div>

        {/* Map Pins */}
        {filteredMapActivities.map(act => {
          const isSelected = selectedActivity?.id === act.id;
          const pos = getMapPosition(act.coordinates);

          return (
            <div
              key={act.id}
              style={{ left: pos.left, top: pos.top }}
              onClick={() => handleSelectPin(act)}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
            >
              {/* Ripple ping if selected */}
              {isSelected && (
                <span className="absolute -inset-2 rounded-full bg-red-600/30 animate-ping" />
              )}

              {/* Pin Icon button */}
              <div
                className={`relative flex items-center gap-1 px-2.5 py-1 rounded-full shadow-lg transition-all duration-200 ${
                  isSelected
                    ? 'bg-red-800 text-white scale-110 ring-2 ring-white z-30'
                    : 'bg-white text-stone-900 hover:bg-amber-100 hover:scale-105 border border-stone-300'
                }`}
              >
                <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-300' : 'text-red-700'}`} />
                <span className="text-[11px] font-bold whitespace-nowrap max-w-[120px] truncate">
                  {act.district}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Location Preview Card */}
      {selectedActivity && (
        <div className="bg-[#FAF6F0] rounded-2xl p-5 border border-amber-200/80 flex flex-col md:flex-row items-center justify-between gap-5 animate-in fade-in duration-200">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <img
              src={selectedActivity.coverImage}
              alt={selectedActivity.title}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover border border-stone-200 shrink-0"
            />
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-950">
                  {selectedActivity.category}
                </span>
                <span className="text-[11px] text-stone-500 font-medium">
                  {selectedActivity.province}
                </span>
              </div>
              <h3 className="font-serif font-bold text-base text-stone-900 truncate">
                {selectedActivity.title}
              </h3>
              <p className="text-xs text-stone-600 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-red-700 shrink-0" />
                <strong className="text-stone-800">{selectedActivity.venue}</strong> ({selectedActivity.district})
              </p>
              <p className="text-xs text-stone-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                <span>{selectedActivity.startDate} at {selectedActivity.startTime}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] text-stone-400 block uppercase font-bold">Price</span>
              <span className="font-serif font-extrabold text-sm text-stone-900">
                {selectedActivity.priceType === 'free' ? 'Free Entry' : `NPR ${selectedActivity.priceAmountNPR}`}
              </span>
            </div>
            <button
              onClick={() => handleOpenDetail(selectedActivity.id)}
              className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-red-800 to-amber-800 hover:from-red-900 hover:to-amber-900 text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>View Full Details & Register</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
