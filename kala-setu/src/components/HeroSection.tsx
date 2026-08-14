import React from 'react';
import {
  Search,
  MapPin,
  Sparkles,
  Calendar,
  Music,
  Users,
  Award,
  ChevronRight,
  TrendingUp,
  Filter
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ACTIVITY_CATEGORIES, POPULAR_DISTRICTS } from '../data/mockData';

export const HeroSection: React.FC = () => {
  const { filters, setFilters, setCurrentView, activities } = useApp();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentView('explore');
  };

  const handleCategoryQuickPick = (cat: string) => {
    setFilters(prev => ({ ...prev, category: cat as any }));
    setCurrentView('explore');
  };

  const activeAuditionsCount = activities.reduce(
    (acc, act) => acc + (act.performerRequirements ? act.performerRequirements.length : 0),
    0
  );

  const activeVolunteersCount = activities.reduce(
    (acc, act) => acc + (act.volunteerRequirements ? act.volunteerRequirements.length : 0),
    0
  );

  return (
    <div className="relative overflow-hidden bg-[#FDFCFB] border-b border-[#E6E0D8] pt-8 pb-12 sm:pb-16">
      {/* Subtle geometric light accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D35400]/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#2D3436]/5 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F1EDE9] border border-[#E6E0D8] text-[#2D3436] text-[10px] font-bold uppercase tracking-widest mb-4 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#D35400]"></span>
            <span>Living Intangible Heritage of Nepal</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#2D3436] tracking-tight leading-[1.1]">
            Discover culture.{' '}
            <span className="text-[#D35400]">
              Experience it.
            </span>{' '}
            Participate in it.
          </h1>

          {/* Subtitle */}
          <p className="mt-3.5 text-sm sm:text-base text-[#636E72] max-w-2xl mx-auto font-normal leading-relaxed">
            From ancient Charya dances and sacred festivals to mountain Sarangi jams, youth workshops, and open performer casting calls across Nepal.
          </p>

          {/* Search & Location Bar Box */}
          <form
            onSubmit={handleSearchSubmit}
            className="mt-7 sm:mt-8 bg-white p-2 sm:p-2.5 rounded-2xl shadow-sm border border-[#E6E0D8] max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-2"
          >
            {/* Search Input */}
            <div className="relative flex-1 w-full flex items-center pl-3">
              <Search className="w-4 h-4 text-[#D35400] shrink-0" />
              <input
                id="hero-search-input"
                type="text"
                value={filters.searchQuery}
                onChange={e => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                placeholder="Search festivals, dances, workshops, auditions..."
                className="w-full pl-2.5 pr-4 py-2 text-xs sm:text-sm text-[#2D3436] placeholder-[#B2BEC3] bg-transparent focus:outline-hidden"
              />
            </div>

            {/* Location selector divider on desktop */}
            <div className="hidden sm:block w-px h-8 bg-[#E6E0D8]" />

            {/* District dropdown */}
            <div className="relative w-full sm:w-48 flex items-center pl-3 sm:pl-1">
              <MapPin className="w-4 h-4 text-[#D35400] shrink-0" />
              <select
                id="hero-district-select"
                value={filters.district}
                onChange={e => setFilters(prev => ({ ...prev, district: e.target.value }))}
                className="w-full pl-1.5 pr-4 py-2 text-xs font-semibold text-[#2D3436] bg-transparent focus:outline-hidden cursor-pointer"
              >
                <option value="All">All of Nepal</option>
                {POPULAR_DISTRICTS.map(dist => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              id="hero-search-submit-btn"
              className="w-full sm:w-auto px-6 py-2.5 bg-[#D35400] hover:bg-[#BA4A00] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <span>Explore</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Filter Badges */}
          <div className="mt-4 flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap text-xs">
            <span className="text-[#B2BEC3] text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 mr-1">
              <Sparkles className="w-3 h-3 text-[#D35400]" />
              <span>Popular:</span>
            </span>

            {['Traditional Dance', 'Musical Instruments', 'Cultural Festival', 'Workshop'].map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryQuickPick(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  filters.category === cat
                    ? 'bg-[#D35400] text-white shadow-2xs'
                    : 'bg-white hover:bg-[#F8F5F2] text-[#2D3436] border border-[#E6E0D8] hover:border-[#D35400]'
                }`}
              >
                {cat}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setFilters(prev => ({ ...prev, participationType: 'perform' }));
                setCurrentView('participate');
              }}
              className="px-3 py-1 rounded-full text-xs font-bold bg-[#F8F5F2] text-[#D35400] border border-[#D35400]/40 hover:bg-[#D35400] hover:text-white transition-all flex items-center gap-1 cursor-pointer"
            >
              <Music className="w-3 h-3" />
              <span>Casting Calls ({activeAuditionsCount})</span>
            </button>
          </div>
        </div>

        {/* 4 Pillars Stat Band */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          <div
            onClick={() => {
              setCurrentView('participate');
            }}
            className="p-4 rounded-2xl bg-white border border-[#E6E0D8] shadow-xs hover:border-[#D35400] transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F8F5F2] border border-[#E6E0D8] flex items-center justify-center text-[#D35400] group-hover:scale-105 transition-transform">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-[#B2BEC3] font-bold uppercase tracking-widest">Attend</p>
                <p className="text-sm font-bold text-[#2D3436]">Festivals & Jatras</p>
              </div>
            </div>
          </div>

          <div
            onClick={() => {
              setCurrentView('culture');
            }}
            className="p-4 rounded-2xl bg-white border border-[#E6E0D8] shadow-xs hover:border-[#D35400] transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F8F5F2] border border-[#E6E0D8] flex items-center justify-center text-[#2E7D32] group-hover:scale-105 transition-transform">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-[#B2BEC3] font-bold uppercase tracking-widest">Learn</p>
                <p className="text-sm font-bold text-[#2D3436]">Masterclasses</p>
              </div>
            </div>
          </div>

          <div
            onClick={() => {
              setCurrentView('participate');
            }}
            className="p-4 rounded-2xl bg-white border border-[#E6E0D8] shadow-xs hover:border-[#D35400] transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F8F5F2] border border-[#E6E0D8] flex items-center justify-center text-[#D35400] group-hover:scale-105 transition-transform">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-[#B2BEC3] font-bold uppercase tracking-widest">Perform</p>
                <p className="text-sm font-bold text-[#2D3436]">{activeAuditionsCount} Open Calls</p>
              </div>
            </div>
          </div>

          <div
            onClick={() => {
              setCurrentView('participate');
            }}
            className="p-4 rounded-2xl bg-white border border-[#E6E0D8] shadow-xs hover:border-[#D35400] transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F8F5F2] border border-[#E6E0D8] flex items-center justify-center text-[#2D3436] group-hover:scale-105 transition-transform">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-[#B2BEC3] font-bold uppercase tracking-widest">Volunteer</p>
                <p className="text-sm font-bold text-[#2D3436]">Heritage Guilds</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
