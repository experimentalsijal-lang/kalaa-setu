import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Heart,
  Share2,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  Users,
  Music,
  BookOpen,
  DollarSign,
  Info,
  Sparkles,
  Ticket,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventCard } from '../components/EventCard';

export const EventDetailView: React.FC = () => {
  const {
    selectedEventId,
    setCurrentView,
    activities,
    setSelectedEventId,
    toggleSaveEvent,
    isEventSaved,
    setActiveModal,
    setModalTargetData
  } = useApp();

  const activity = activities.find(a => a.id === selectedEventId) || activities[0];
  const saved = isEventSaved(activity.id);

  const [activeTab, setActiveTab] = useState<'about' | 'context' | 'participation' | 'organizer'>('about');

  const spotsLeft = Math.max(0, activity.capacityTotal - activity.registeredCount);
  const isSoldOut = spotsLeft === 0;

  const handleRegisterClick = () => {
    setModalTargetData(activity);
    setActiveModal('register');
  };

  const handleApplyPerformerClick = (req: any) => {
    setModalTargetData({ activity, requirement: req });
    setActiveModal('apply_performer');
  };

  const handleApplyVolunteerClick = (req: any) => {
    setModalTargetData({ activity, requirement: req });
    setActiveModal('apply_volunteer');
  };

  const handleShareClick = () => {
    setModalTargetData(activity);
    setActiveModal('share');
  };

  const handleReportClick = () => {
    setModalTargetData(activity);
    setActiveModal('report');
  };

  const relatedActivities = activities.filter(
    a => a.id !== activity.id && (a.category === activity.category || a.district === activity.district)
  );

  return (
    <div className="min-h-screen bg-[#FBF9F5] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Back & Action Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentView('explore')}
            className="flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-stone-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Opportunities Feed</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShareClick}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-stone-100 border border-stone-300 rounded-xl text-xs font-semibold text-stone-700 shadow-2xs cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>

            <button
              onClick={() => toggleSaveEvent(activity.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-xl text-xs font-semibold shadow-2xs transition-all cursor-pointer ${
                saved
                  ? 'bg-red-600 text-white border-red-700'
                  : 'bg-white hover:bg-stone-100 text-stone-700 border-stone-300'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-white' : ''}`} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              onClick={handleReportClick}
              className="p-1.5 text-stone-400 hover:text-red-700 rounded-lg"
              title="Report Event"
            >
              <AlertTriangle className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hero Cover Card */}
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="relative aspect-21/9 w-full bg-stone-900">
            <img
              src={activity.coverImage}
              alt={activity.title}
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* Bottom info on cover */}
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold px-3 py-1 bg-amber-500 text-stone-950 rounded-full">
                  {activity.category}
                </span>
                {activity.isVerifiedEvent && (
                  <span className="text-xs font-bold px-3 py-1 bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Cultural Event</span>
                  </span>
                )}
                {activity.isToday && (
                  <span className="text-xs font-bold px-3 py-1 bg-red-600 text-white rounded-full animate-pulse">
                    Happening Today
                  </span>
                )}
              </div>

              <h1 className="font-serif font-extrabold text-2xl sm:text-4xl text-white">
                {activity.title}
              </h1>
              <p className="text-xs sm:text-sm text-stone-200 max-w-2xl leading-relaxed">
                {activity.tagline}
              </p>
            </div>
          </div>

          {/* Quick Details Bar */}
          <div className="p-6 sm:p-8 bg-[#FAF6F0] border-b border-stone-200 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
              <div>
                <span className="text-stone-400 font-semibold uppercase tracking-wider block text-[10px]">
                  Date
                </span>
                <span className="font-bold text-stone-900">{activity.startDate}</span>
                {activity.endDate && activity.endDate !== activity.startDate && (
                  <span className="text-stone-500 block text-[11px]">to {activity.endDate}</span>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
              <div>
                <span className="text-stone-400 font-semibold uppercase tracking-wider block text-[10px]">
                  Time
                </span>
                <span className="font-bold text-stone-900">
                  {activity.startTime} - {activity.endTime}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              <div>
                <span className="text-stone-400 font-semibold uppercase tracking-wider block text-[10px]">
                  Venue
                </span>
                <span className="font-bold text-stone-900">{activity.venue}</span>
                <span className="text-stone-500 block text-[11px]">{activity.district}, {activity.province}</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Ticket className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
              <div>
                <span className="text-stone-400 font-semibold uppercase tracking-wider block text-[10px]">
                  Registration
                </span>
                <span className="font-bold text-stone-900">
                  {activity.priceType === 'free' ? 'Free Entry' : `NPR ${activity.priceAmountNPR.toLocaleString()}`}
                </span>
                <span className="text-stone-500 block text-[11px]">Deadline: {activity.registrationDeadline}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid: Detail Tabs + Right Registration Box */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left 2 Cols: Tabs & Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tab navigation */}
            <div className="flex items-center gap-1 bg-white p-1 rounded-2xl border border-stone-200 shadow-2xs">
              {[
                { id: 'about', label: 'About Event' },
                { id: 'context', label: 'Cultural Context' },
                { id: 'participation', label: 'Participation Options' },
                { id: 'organizer', label: 'Organizer' }
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id as any)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === t.id
                      ? 'bg-amber-800 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* TAB 1: ABOUT */}
            {activeTab === 'about' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-6 text-sm text-stone-700 leading-relaxed animate-in fade-in duration-200">
                <div>
                  <h2 className="font-serif font-bold text-xl text-stone-900 mb-3">About the Experience</h2>
                  <p className="text-stone-600 leading-relaxed">{activity.about}</p>
                </div>

                {activity.highlights && activity.highlights.length > 0 && (
                  <div>
                    <h3 className="font-serif font-bold text-base text-stone-900 mb-3">Highlights & Program</h3>
                    <div className="space-y-2">
                      {activity.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-stone-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-stone-400 font-semibold uppercase text-[10px] block">Audience Suitability</span>
                    <span className="font-bold text-stone-800">{activity.audienceType}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 font-semibold uppercase text-[10px] block">Skill Level Requirement</span>
                    <span className="font-bold text-stone-800 capitalize">{activity.skillLevel} Level</span>
                  </div>
                </div>

                {/* Gallery */}
                {activity.galleryImages && activity.galleryImages.length > 0 && (
                  <div>
                    <h3 className="font-serif font-bold text-base text-stone-900 mb-3">Photo Impressions</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {activity.galleryImages.map((img, i) => (
                        <img
                          key={i}
                          src={img}
                          alt="Cultural activity gallery"
                          className="rounded-xl object-cover h-36 w-full border border-stone-200"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: CULTURAL CONTEXT */}
            {activeTab === 'context' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-6 text-sm text-stone-700 leading-relaxed animate-in fade-in duration-200">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-amber-700" />
                  <h2 className="font-serif font-bold text-xl text-stone-900">
                    Cultural Significance & Tradition
                  </h2>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-1 text-xs">
                  <span className="text-stone-500 font-semibold uppercase text-[10px] block">
                    Tradition & Custodian Community
                  </span>
                  <p className="font-serif font-bold text-base text-amber-950">
                    {activity.culturalContext.traditionName}
                  </p>
                  <p className="text-stone-700 font-medium">
                    {activity.culturalContext.communityOrRegion}
                  </p>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-base text-stone-900 mb-2">Significance & Living Heritage</h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {activity.culturalContext.significanceSummary}
                  </p>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-base text-stone-900 mb-2">Historical Roots</h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {activity.culturalContext.historicalOrigin}
                  </p>
                </div>

                {activity.culturalContext.culturalEtiquette && (
                  <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                    <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-2">
                      <Info className="w-4 h-4 text-blue-700" />
                      <span>Respectful Cultural Etiquette</span>
                    </h4>
                    <ul className="space-y-1 text-xs text-stone-600">
                      {activity.culturalContext.culturalEtiquette.map((eq, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-700 mt-1.5 shrink-0" />
                          <span>{eq}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4 border-t border-stone-200 flex items-center justify-between text-xs text-stone-500">
                  <span>Source: {activity.culturalContext.verifiedSource}</span>
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Authenticity</span>
                  </span>
                </div>
              </div>
            )}

            {/* TAB 3: PARTICIPATION OPTIONS */}
            {activeTab === 'participation' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* 1. Attend & Learn */}
                <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Ticket className="w-5 h-5 text-amber-700" />
                      <h3 className="font-serif font-bold text-lg text-stone-900">Attend or Learn</h3>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">
                      {activity.priceType === 'free' ? 'Free Admission' : `NPR ${activity.priceAmountNPR}`}
                    </span>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed">
                    General registration for spectators, learners, and workshop participants.
                  </p>

                  <button
                    onClick={handleRegisterClick}
                    className="w-full py-3 bg-gradient-to-r from-red-800 to-amber-800 hover:from-red-900 hover:to-amber-900 text-white rounded-xl font-bold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Register / Claim Pass</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 2. Performer Casting Calls */}
                {activity.performerRequirements && activity.performerRequirements.length > 0 && (
                  <div className="bg-white rounded-3xl p-6 border border-amber-300/80 shadow-2xs space-y-4">
                    <div className="flex items-center gap-2 text-amber-950">
                      <Music className="w-5 h-5 text-amber-700" />
                      <h3 className="font-serif font-bold text-lg">Performer Casting Call</h3>
                    </div>

                    <div className="space-y-3">
                      {activity.performerRequirements.map(req => (
                        <div key={req.id} className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-bold text-sm text-stone-900">{req.roleName}</h4>
                              <p className="text-stone-500 font-semibold">{req.discipline}</p>
                            </div>
                            <span className="font-bold text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded">
                              {req.countNeeded - req.countFilled} Spots Open
                            </span>
                          </div>

                          <div className="text-stone-700">
                            <strong>Compensation:</strong> {req.compensation}
                          </div>

                          <div className="flex justify-end pt-2">
                            <button
                              onClick={() => handleApplyPerformerClick(req)}
                              className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white font-bold rounded-xl shadow-xs cursor-pointer"
                            >
                              Apply as Performer
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. Volunteer Roles */}
                {activity.volunteerRequirements && activity.volunteerRequirements.length > 0 && (
                  <div className="bg-white rounded-3xl p-6 border border-teal-200 shadow-2xs space-y-4">
                    <div className="flex items-center gap-2 text-teal-950">
                      <Users className="w-5 h-5 text-teal-700" />
                      <h3 className="font-serif font-bold text-lg">Volunteer Opportunities</h3>
                    </div>

                    <div className="space-y-3">
                      {activity.volunteerRequirements.map(req => (
                        <div key={req.id} className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200 text-xs space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-bold text-sm text-stone-900">{req.roleName}</h4>
                              <p className="text-stone-500 font-semibold">{req.hoursPerDay}</p>
                            </div>
                            <span className="font-bold text-teal-900 bg-teal-200/80 px-2 py-0.5 rounded">
                              {req.countNeeded - req.countFilled} Needed
                            </span>
                          </div>

                          <div className="flex justify-end pt-2">
                            <button
                              onClick={() => handleApplyVolunteerClick(req)}
                              className="px-4 py-2 bg-teal-800 hover:bg-teal-900 text-white font-bold rounded-xl shadow-xs cursor-pointer"
                            >
                              Apply as Volunteer
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: ORGANIZER */}
            {activeTab === 'organizer' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-5 animate-in fade-in duration-200">
                <div className="flex items-center gap-4">
                  <img
                    src={activity.organizer.avatar}
                    alt={activity.organizer.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-stone-200 shadow-xs"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h2 className="font-serif font-bold text-lg text-stone-900">
                        {activity.organizer.name}
                      </h2>
                      {activity.organizer.isVerified && (
                        <ShieldCheck className="w-4 h-4 text-amber-600" />
                      )}
                    </div>
                    <p className="text-xs text-amber-800 font-semibold">{activity.organizer.badgeType}</p>
                    <p className="text-xs text-stone-500 mt-0.5">Est. {activity.organizer.establishedYear} • {activity.organizer.location}</p>
                  </div>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed border-t border-stone-100 pt-4">
                  {activity.organizer.bio}
                </p>

                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Contact Email:</span>
                    <span className="font-semibold text-stone-800">{activity.organizer.contactEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Official Phone:</span>
                    <span className="font-semibold text-stone-800">{activity.organizer.contactPhone}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Col: Registration Card Sticky */}
          <div className="bg-white rounded-3xl p-6 border-2 border-amber-300/70 shadow-lg space-y-5 sticky top-24">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <div>
                <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Price</span>
                <span className="font-serif font-extrabold text-2xl text-stone-900">
                  {activity.priceType === 'free' ? 'Free Entry' : `NPR ${activity.priceAmountNPR.toLocaleString()}`}
                </span>
              </div>
              <span className="text-xs px-2.5 py-1 bg-amber-100 text-amber-900 font-bold rounded-lg">
                {spotsLeft > 0 ? `${spotsLeft} spots remaining` : 'Sold Out'}
              </span>
            </div>

            {/* Capacity Progress Bar */}
            <div>
              <div className="flex justify-between text-[11px] text-stone-500 font-medium mb-1">
                <span>Registration Capacity</span>
                <span>{activity.registeredCount} / {activity.capacityTotal} registered</span>
              </div>
              <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden border border-stone-200">
                <div
                  className="bg-amber-600 h-full rounded-full transition-all"
                  style={{ width: `${Math.min(100, (activity.registeredCount / activity.capacityTotal) * 100)}%` }}
                />
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={handleRegisterClick}
                disabled={isSoldOut}
                className={`w-full py-3 rounded-xl font-bold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  isSoldOut
                    ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-red-800 to-amber-800 hover:from-red-900 hover:to-amber-900 text-white'
                }`}
              >
                <Ticket className="w-4 h-4" />
                <span>{isSoldOut ? 'Event Full' : 'Join / Register for Activity'}</span>
              </button>

              <button
                onClick={() => toggleSaveEvent(activity.id)}
                className={`w-full py-2.5 rounded-xl font-semibold text-xs border transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                  saved
                    ? 'bg-red-50 text-red-800 border-red-200'
                    : 'bg-stone-50 text-stone-700 border-stone-300 hover:bg-stone-100'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-red-700 text-red-700' : ''}`} />
                <span>{saved ? 'Saved to Profile' : 'Save for Later'}</span>
              </button>
            </div>

            <div className="pt-3 border-t border-stone-100 text-[11px] text-stone-500 space-y-1 text-center">
              <p>✓ Digital QR Entry Pass generated instantly</p>
              <p>✓ Direct contribution to heritage practitioners</p>
            </div>
          </div>
        </div>

        {/* Similar Cultural Activities */}
        {relatedActivities.length > 0 && (
          <div className="space-y-4 pt-6 border-t border-stone-200">
            <h2 className="font-serif font-bold text-xl text-stone-900">
              Related Cultural Opportunities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedActivities.slice(0, 3).map(act => (
                <EventCard key={act.id} activity={act} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
