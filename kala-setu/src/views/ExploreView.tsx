import React, { useState } from 'react';
import {
  Search,
  Filter,
  SlidersHorizontal,
  MapPin,
  Calendar,
  Layers,
  Sparkles,
  X,
  RotateCcw,
  LayoutGrid,
  Map as MapIcon,
  Music,
  CheckCircle2,
  DollarSign
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventCard } from '../components/EventCard';
import { ACTIVITY_CATEGORIES, POPULAR_DISTRICTS, PROVINCES_OF_NEPAL } from '../data/mockData';
import { CulturalMapView } from './CulturalMapView';

export const ExploreView: React.FC = () => {
  const { filters, setFilters, resetFilters, filteredActivities } = useApp();
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const activeFiltersCount = [
    filters.searchQuery !== '',
    filters.category !== 'All',
    filters.participationType !== 'all',
    filters.province !== 'All',
    filters.district !== 'All',
    filters.dateFilter !== 'all',
    filters.priceFilter !== 'all',
    filters.skillLevel !== 'all'
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#FDFCFB] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Header & Search Bar */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E0D8] shadow-xs space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-extrabold text-2xl sm:text-3xl text-[#2D3436] tracking-tight">
                Explore Nepali Cultural Activities
              </h1>
              <p className="text-xs sm:text-sm text-[#636E72] mt-1 leading-relaxed">
                Find performances, masterclasses, festivals, auditions, and volunteer calls across Nepal.
              </p>
            </div>

            {/* View Mode Toggle: Grid vs Map */}
            <div className="flex items-center gap-1 bg-[#F8F5F2] p-1 rounded-xl border border-[#E6E0D8] self-start md:self-auto">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#2D3436] shadow-xs border border-[#E6E0D8]'
                    : 'text-[#636E72] hover:text-[#2D3436]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  viewMode === 'map'
                    ? 'bg-white text-[#2D3436] shadow-xs border border-[#E6E0D8]'
                    : 'text-[#636E72] hover:text-[#2D3436]'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>Map</span>
              </button>
            </div>
          </div>

          {/* Search bar & quick filter pills */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#D35400] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filters.searchQuery}
                onChange={e => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                placeholder="Search by tradition name, instrument, teacher, venue, or keyword..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#F8F5F2] border border-[#E6E0D8] rounded-xl text-xs sm:text-sm text-[#2D3436] placeholder-[#B2BEC3] focus:bg-white focus:outline-hidden focus:border-[#D35400]"
              />
              {filters.searchQuery && (
                <button
                  onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#636E72] hover:text-[#2D3436]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Mobile Filter toggle button */}
            <button
              onClick={() => setIsFilterDrawerOpen(!isFilterDrawerOpen)}
              className="lg:hidden flex items-center justify-center gap-2 px-4 py-2.5 bg-[#2D3436] text-white rounded-xl text-xs font-bold uppercase tracking-wider"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
            </button>
          </div>

          {/* Quick Participation Type Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <span className="text-[#B2BEC3] font-bold uppercase tracking-widest text-[10px] shrink-0">
              I want to:
            </span>
            <button
              onClick={() => setFilters(prev => ({ ...prev, participationType: 'all' }))}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer uppercase tracking-wider ${
                filters.participationType === 'all'
                  ? 'bg-[#2D3436] text-white'
                  : 'bg-[#F8F5F2] text-[#636E72] hover:text-[#2D3436] border border-[#E6E0D8]'
              }`}
            >
              All Types
            </button>
            <button
              onClick={() => setFilters(prev => ({ ...prev, participationType: 'attend' }))}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer uppercase tracking-wider ${
                filters.participationType === 'attend'
                  ? 'bg-[#D35400] text-white'
                  : 'bg-white text-[#2D3436] border border-[#E6E0D8] hover:border-[#D35400]'
              }`}
            >
              Watch & Attend
            </button>
            <button
              onClick={() => setFilters(prev => ({ ...prev, participationType: 'learn' }))}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer uppercase tracking-wider ${
                filters.participationType === 'learn'
                  ? 'bg-[#2E7D32] text-white'
                  : 'bg-white text-[#2D3436] border border-[#E6E0D8] hover:border-[#2E7D32]'
              }`}
            >
              Learn & Workshop
            </button>
            <button
              onClick={() => setFilters(prev => ({ ...prev, participationType: 'perform' }))}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer uppercase tracking-wider ${
                filters.participationType === 'perform'
                  ? 'bg-[#D35400] text-white'
                  : 'bg-white text-[#2D3436] border border-[#E6E0D8] hover:border-[#D35400]'
              }`}
            >
              Perform & Audition
            </button>
            <button
              onClick={() => setFilters(prev => ({ ...prev, participationType: 'volunteer' }))}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer uppercase tracking-wider ${
                filters.participationType === 'volunteer'
                  ? 'bg-[#2E7D32] text-white'
                  : 'bg-white text-[#2D3436] border border-[#E6E0D8] hover:border-[#2E7D32]'
              }`}
            >
              Volunteer for Heritage
            </button>
          </div>
        </div>

        {/* Explore Body: Sidebar Filters + Main Grid / Map */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block bg-white rounded-2xl p-5 border border-[#E6E0D8] shadow-xs space-y-5 sticky top-24">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E0D8]">
              <div className="flex items-center gap-1.5 font-bold text-[#2D3436] text-xs uppercase tracking-wider">
                <SlidersHorizontal className="w-4 h-4 text-[#D35400]" />
                <span>Filter Opportunities</span>
              </div>
              {activeFiltersCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="text-xs text-[#D35400] hover:text-[#BA4A00] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-[10px] font-bold text-[#2D3436] uppercase tracking-widest mb-2">
                Activity Category
              </label>
              <select
                value={filters.category}
                onChange={e => setFilters(prev => ({ ...prev, category: e.target.value as any }))}
                className="w-full p-2 bg-[#F8F5F2] border border-[#E6E0D8] rounded-lg text-xs font-medium text-[#2D3436] focus:outline-hidden focus:border-[#D35400]"
              >
                <option value="All">All Categories ({ACTIVITY_CATEGORIES.length})</option>
                {ACTIVITY_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Location: Province & District */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold text-[#2D3436] uppercase tracking-widest">
                Location in Nepal
              </label>
              <select
                value={filters.province}
                onChange={e => setFilters(prev => ({ ...prev, province: e.target.value }))}
                className="w-full p-2 bg-[#F8F5F2] border border-[#E6E0D8] rounded-lg text-xs font-medium text-[#2D3436] focus:outline-hidden focus:border-[#D35400]"
              >
                <option value="All">All Provinces</option>
                {PROVINCES_OF_NEPAL.map(prov => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>

              <select
                value={filters.district}
                onChange={e => setFilters(prev => ({ ...prev, district: e.target.value }))}
                className="w-full p-2 bg-[#F8F5F2] border border-[#E6E0D8] rounded-lg text-xs font-medium text-[#2D3436] focus:outline-hidden focus:border-[#D35400]"
              >
                <option value="All">All Districts</option>
                {POPULAR_DISTRICTS.map(dist => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>

            {/* Date filter */}
            <div>
              <label className="block text-[10px] font-bold text-[#2D3436] uppercase tracking-widest mb-2">
                When
              </label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {[
                  { id: 'all', label: 'Anytime' },
                  { id: 'today', label: 'Today' },
                  { id: 'this_week', label: 'This Week' },
                  { id: 'this_month', label: 'This Month' }
                ].map(d => (
                  <button
                    key={d.id}
                    onClick={() => setFilters(prev => ({ ...prev, dateFilter: d.id as any }))}
                    className={`py-1.5 px-2 rounded-lg font-bold text-xs uppercase tracking-wider text-center border transition-all cursor-pointer ${
                      filters.dateFilter === d.id
                        ? 'bg-[#D35400] text-white border-[#D35400]'
                        : 'bg-[#F8F5F2] text-[#2D3436] border-[#E6E0D8] hover:border-[#D35400]'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <label className="block text-[10px] font-bold text-[#2D3436] uppercase tracking-widest mb-2">
                Price
              </label>
              <div className="grid grid-cols-3 gap-1.5 text-xs">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'free', label: 'Free' },
                  { id: 'paid', label: 'Paid' }
                ].map(p => (
                  <button
                    key={p.id}
                    onClick={() => setFilters(prev => ({ ...prev, priceFilter: p.id as any }))}
                    className={`py-1.5 px-2 rounded-lg font-bold text-xs uppercase tracking-wider text-center border transition-all cursor-pointer ${
                      filters.priceFilter === p.id
                        ? 'bg-[#D35400] text-white border-[#D35400]'
                        : 'bg-[#F8F5F2] text-[#2D3436] border-[#E6E0D8] hover:border-[#D35400]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Skill Level */}
            <div>
              <label className="block text-[10px] font-bold text-[#2D3436] uppercase tracking-widest mb-2">
                Skill Level
              </label>
              <select
                value={filters.skillLevel}
                onChange={e => setFilters(prev => ({ ...prev, skillLevel: e.target.value as any }))}
                className="w-full p-2 bg-[#F8F5F2] border border-[#E6E0D8] rounded-lg text-xs font-medium text-[#2D3436] focus:outline-hidden focus:border-[#D35400]"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner Friendly</option>
                <option value="intermediate">Intermediate Practitioner</option>
                <option value="advanced">Master / Advanced</option>
              </select>
            </div>
          </div>

          {/* Main Results Feed */}
          <div className="lg:col-span-3 space-y-5">
            {/* Sorting & Results Count bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#E6E0D8] shadow-2xs">
              <p className="text-xs font-medium text-[#636E72]">
                Showing <strong className="text-[#2D3436] font-bold">{filteredActivities.length}</strong> cultural opportunities across Nepal
              </p>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#B2BEC3] uppercase tracking-wider text-[10px] font-bold">Sort:</span>
                <select
                  value={filters.sortBy}
                  onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
                  className="bg-[#F8F5F2] border border-[#E6E0D8] rounded-lg px-2.5 py-1 text-xs font-semibold text-[#2D3436] focus:outline-hidden"
                >
                  <option value="trending">🔥 Trending</option>
                  <option value="date_asc">📅 Date (Soonest)</option>
                  <option value="popular">👥 Most Popular</option>
                  <option value="newest">✨ Newly Listed</option>
                </select>
              </div>
            </div>

            {/* View Mode: Map or Grid */}
            {viewMode === 'map' ? (
              <CulturalMapView activities={filteredActivities} />
            ) : filteredActivities.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#E6E0D8] space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F8F5F2] text-[#D35400] border border-[#E6E0D8] mx-auto flex items-center justify-center">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl text-[#2D3436]">No activities found matching your filters</h3>
                <p className="text-xs text-[#636E72] max-w-md mx-auto leading-relaxed">
                  Try adjusting your search query, choosing a different district, or clearing filters to explore all events across Nepal.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-5 py-2.5 bg-[#D35400] hover:bg-[#BA4A00] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredActivities.map(activity => (
                  <EventCard key={activity.id} activity={activity} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
