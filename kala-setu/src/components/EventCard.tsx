import React from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Heart,
  ShieldCheck,
  CheckCircle2,
  Users,
  Sparkles,
  ArrowRight,
  Music,
  Share2
} from 'lucide-react';
import { CulturalActivity } from '../types';
import { useApp } from '../context/AppContext';

interface EventCardProps {
  activity: CulturalActivity;
  compact?: boolean;
}

export const EventCard: React.FC<EventCardProps> = ({ activity, compact = false }) => {
  const {
    setSelectedEventId,
    setCurrentView,
    toggleSaveEvent,
    isEventSaved,
    setActiveModal,
    setModalTargetData
  } = useApp();

  const saved = isEventSaved(activity.id);
  const spotsLeft = Math.max(0, activity.capacityTotal - activity.registeredCount);
  const isSoldOut = spotsLeft === 0;

  const handleCardClick = () => {
    setSelectedEventId(activity.id);
    setCurrentView('event-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setModalTargetData(activity);
    setActiveModal('share');
  };

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSaveEvent(activity.id);
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Traditional Dance':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'Traditional Music':
      case 'Musical Instruments':
        return 'bg-amber-100 text-amber-900 border-amber-200';
      case 'Cultural Festival':
        return 'bg-red-100 text-red-900 border-red-200';
      case 'Workshop':
        return 'bg-emerald-100 text-emerald-900 border-emerald-200';
      case 'Exhibition':
        return 'bg-purple-100 text-purple-900 border-purple-200';
      default:
        return 'bg-stone-100 text-stone-800 border-stone-200';
    }
  };

  return (
    <div
      id={`event-card-${activity.id}`}
      onClick={handleCardClick}
      className={`group bg-white rounded-2xl border border-[#E6E0D8] shadow-xs hover:shadow-md hover:border-[#D35400]/60 transition-all duration-200 flex flex-col overflow-hidden cursor-pointer relative ${
        compact ? 'h-full' : ''
      }`}
    >
      {/* Image & Overlay Tags */}
      <div className="relative aspect-16/10 sm:aspect-16/9 w-full overflow-hidden bg-[#F8F5F2]">
        <img
          src={activity.coverImage}
          alt={activity.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Subtle dark gradient overlay at bottom of image for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Top Badges: Category, Verified & Save button */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="bg-white/95 backdrop-blur-xs text-[#2D3436] border border-[#E6E0D8] px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider shadow-sm pointer-events-auto">
              {activity.category}
            </span>

            {activity.organizer.isVerified && (
              <span className="bg-[#2E7D32] text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1 pointer-events-auto">
                <ShieldCheck className="w-3 h-3" />
                <span>Verified</span>
              </span>
            )}

            {activity.isToday && (
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#D35400] text-white shadow-sm pointer-events-auto">
                Today
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button
              id={`share-btn-${activity.id}`}
              onClick={handleShareClick}
              className="p-1.5 rounded-full bg-white/90 hover:bg-white text-[#2D3436] shadow-sm backdrop-blur-xs transition-all hover:scale-110 cursor-pointer"
              title="Share event"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
            <button
              id={`save-btn-${activity.id}`}
              onClick={handleSaveClick}
              className={`p-1.5 rounded-full shadow-sm backdrop-blur-xs transition-all hover:scale-110 cursor-pointer ${
                saved
                  ? 'bg-[#D35400] text-white'
                  : 'bg-white/90 hover:bg-white text-[#2D3436] hover:text-[#D35400]'
              }`}
              title={saved ? 'Remove from saved' : 'Save event'}
            >
              <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>

        {/* Bottom image badge: Price & Capacity */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
          <span className="font-bold px-2 py-0.5 rounded bg-[#2D3436]/90 backdrop-blur-xs text-[11px] uppercase tracking-wider border border-white/10">
            {activity.priceType === 'free' ? (
              <span className="text-emerald-400 font-bold">Free Entry</span>
            ) : (
              <span>NPR {activity.priceAmountNPR.toLocaleString()}</span>
            )}
          </span>

          <span className="flex items-center gap-1 font-semibold bg-black/60 px-2 py-0.5 rounded backdrop-blur-xs text-[10px] uppercase tracking-wider">
            <Users className="w-3 h-3 text-[#D35400]" />
            <span>{spotsLeft > 0 ? `${spotsLeft} spots` : 'Full'}</span>
          </span>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Participation Types Badges */}
          <div className="flex items-center gap-1.5 flex-wrap mb-2.5">
            {activity.participationTypes.map(type => {
              const label =
                type === 'attend'
                  ? 'Attend'
                  : type === 'learn'
                  ? 'Learn'
                  : type === 'perform'
                  ? 'Perform'
                  : 'Volunteer';
              const isPerform = type === 'perform';
              return (
                <span
                  key={type}
                  className={`text-[9px] uppercase tracking-widest px-2 py-0.5 rounded font-bold ${
                    isPerform
                      ? 'bg-[#D35400] text-white shadow-2xs'
                      : 'bg-[#F1EDE9] text-[#636E72] border border-[#E6E0D8]'
                  }`}
                >
                  {label}
                </span>
              );
            })}

            {activity.performerRequirements && activity.performerRequirements.length > 0 && (
              <span className="text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-emerald-100 text-[#2E7D32] border border-emerald-200 flex items-center gap-1">
                <Music className="w-2.5 h-2.5" />
                <span>Auditions Open</span>
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-bold text-base sm:text-lg text-[#2D3436] group-hover:text-[#D35400] transition-colors line-clamp-2 leading-tight tracking-tight">
            {activity.title}
          </h3>

          <p className="text-xs text-[#636E72] mt-1.5 line-clamp-2 leading-relaxed">
            {activity.tagline || activity.about}
          </p>

          {/* Date & Location Grid */}
          <div className="mt-3.5 space-y-1.5 text-xs text-[#636E72]">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#D35400] shrink-0" />
              <span className="font-semibold text-[#2D3436]">
                {activity.startDate}
                {activity.endDate && activity.endDate !== activity.startDate ? ` – ${activity.endDate}` : ''}
              </span>
              <span className="text-[#B2BEC3]">•</span>
              <Clock className="w-3.5 h-3.5 text-[#B2BEC3] shrink-0" />
              <span className="text-xs">{activity.startTime}</span>
            </div>

            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#D35400] shrink-0 mt-0.5" />
              <span className="truncate">
                <strong className="text-[#2D3436]">{activity.venue}</strong>, {activity.district}
              </span>
            </div>
          </div>
        </div>

        {/* Footer: Organizer & Action CTA */}
        <div className="mt-4 pt-3 border-t border-[#E6E0D8] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={activity.organizer.avatar}
              alt={activity.organizer.name}
              className="w-6 h-6 rounded-full object-cover border border-[#E6E0D8] shrink-0"
            />
            <div className="min-w-0 flex items-center gap-1">
              <span className="text-xs font-semibold text-[#2D3436] truncate">
                {activity.organizer.name}
              </span>
            </div>
          </div>

          <button
            id={`view-event-btn-${activity.id}`}
            onClick={handleCardClick}
            className="flex items-center gap-1 text-xs font-bold text-[#D35400] uppercase tracking-wider group-hover:translate-x-0.5 transition-all shrink-0 cursor-pointer"
          >
            <span>Explore</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
