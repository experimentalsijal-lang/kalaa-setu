import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Flame,
  Calendar,
  Music,
  Users,
  Award,
  Compass,
  MapPin,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HeroSection } from '../components/HeroSection';
import { EventCard } from '../components/EventCard';
import { CULTURAL_HERITAGE_ENTRIES } from '../data/mockData';

export const DiscoverView: React.FC = () => {
  const {
    activities,
    setCurrentView,
    setSelectedEventId,
    setSelectedHeritageId,
    setParticipateActiveTab,
    setFilters,
    setActiveModal,
    setModalTargetData
  } = useApp();

  const happeningNowOrSoon = activities.filter(a => a.isToday || a.isThisWeek);
  const featuredActivities = activities.filter(a => a.isFeatured);
  const trendingActivities = activities.filter(a => a.isTrending);

  // Extract all active performer calls
  const allPerformerCalls: { activity: typeof activities[0]; req: any }[] = [];
  activities.forEach(act => {
    if (act.performerRequirements) {
      act.performerRequirements.forEach(req => {
        if (req.status === 'open') {
          allPerformerCalls.push({ activity: act, req });
        }
      });
    }
  });

  // Extract all active volunteer calls
  const allVolunteerCalls: { activity: typeof activities[0]; req: any }[] = [];
  activities.forEach(act => {
    if (act.volunteerRequirements) {
      act.volunteerRequirements.forEach(req => {
        if (req.status === 'open') {
          allVolunteerCalls.push({ activity: act, req });
        }
      });
    }
  });

  const handleApplyPerformer = (activity: any, req: any) => {
    setModalTargetData({ activity, requirement: req });
    setActiveModal('apply_performer');
  };

  const handleApplyVolunteer = (activity: any, req: any) => {
    setModalTargetData({ activity, requirement: req });
    setActiveModal('apply_volunteer');
  };

  return (
    <div className="min-h-screen pb-16">
      {/* Hero Section */}
      <HeroSection />

      {/* Main Discover Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 pt-10">
        {/* Section 1: Happening Today & This Week */}
        {happeningNowOrSoon.length > 0 && (
          <section id="happening-soon-section">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <div className="flex items-center gap-2 text-red-700 font-bold text-xs uppercase tracking-wider">
                  <Flame className="w-4 h-4 fill-red-700" />
                  <span>Happening Now & This Week</span>
                </div>
                <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-stone-900 mt-1">
                  Active Cultural Opportunities
                </h2>
              </div>
              <button
                onClick={() => {
                  setFilters(prev => ({ ...prev, dateFilter: 'this_week' }));
                  setCurrentView('explore');
                }}
                className="text-xs font-bold text-red-800 hover:text-red-900 flex items-center gap-1 cursor-pointer group"
              >
                <span>View All This Week</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {happeningNowOrSoon.slice(0, 3).map(activity => (
                <EventCard key={activity.id} activity={activity} />
              ))}
            </div>
          </section>
        )}

        {/* Section 2: Open Performer Casting Calls & Auditions */}
        <section id="performer-callouts-section" className="bg-[#2D3436] text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden border border-[#2D3436] shadow-md">
          {/* Subtle glow background */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D35400]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#F1EDE9] border border-white/20 text-[10px] font-bold uppercase tracking-widest mb-2">
                <Music className="w-3.5 h-3.5 text-[#D35400]" />
                <span>Artists & Traditional Practitioners</span>
              </div>
              <h2 className="font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                Open Performer Opportunities
              </h2>
              <p className="text-xs sm:text-sm text-[#B2BEC3] max-w-xl mt-1 leading-relaxed">
                Festivals, trusts, and cultural troupes seeking traditional dancers, Sarangi players, flutists, and percussionists.
              </p>
            </div>

            <button
              onClick={() => {
                setParticipateActiveTab('perform');
                setCurrentView('participate');
              }}
              className="px-5 py-2.5 bg-[#D35400] hover:bg-[#BA4A00] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm transition-all flex items-center gap-1.5 self-start md:self-auto cursor-pointer"
            >
              <span>All Casting Calls</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
            {allPerformerCalls.slice(0, 3).map(({ activity, req }) => (
              <div
                key={req.id}
                className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:border-[#D35400] transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-[#D35400] px-2.5 py-0.5 rounded shadow-2xs">
                      {req.discipline}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-[#B2BEC3]">
                      {req.countNeeded - req.countFilled} spots left
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-white group-hover:text-[#D35400] transition-colors">
                    {req.roleName}
                  </h3>

                  <p className="text-xs text-[#B2BEC3] mt-1 line-clamp-1">
                    Event: <strong className="text-white">{activity.title}</strong>
                  </p>

                  <div className="mt-3 p-2.5 rounded-xl bg-black/30 border border-white/10 text-[11px] space-y-1">
                    <div className="flex justify-between text-[#B2BEC3]">
                      <span className="font-medium">Comp:</span>
                      <span className="font-bold text-emerald-400 text-right">{req.compensation}</span>
                    </div>
                    <div className="flex justify-between text-[#B2BEC3]">
                      <span className="font-medium">Deadline:</span>
                      <span className="text-white">{req.applicationDeadline}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="text-[11px] text-[#B2BEC3] truncate">
                    📍 {activity.venue}, {activity.district}
                  </div>
                  <button
                    onClick={() => handleApplyPerformer(activity, req)}
                    className="px-3.5 py-1.5 bg-[#D35400] hover:bg-[#BA4A00] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all shrink-0 cursor-pointer shadow-xs"
                  >
                    Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Featured Cultural Heritage & Learning */}
        <section id="featured-activities-section">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <div className="flex items-center gap-1.5 text-[#D35400] font-bold text-[10px] uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Living Traditions & Workshops</span>
              </div>
              <h2 className="font-extrabold text-2xl sm:text-3xl text-[#2D3436] tracking-tight mt-1">
                Featured Cultural Experiences
              </h2>
            </div>
            <button
              onClick={() => {
                setFilters(prev => ({ ...prev, category: 'All' }));
                setCurrentView('explore');
              }}
              className="text-xs font-bold text-[#D35400] uppercase tracking-wider hover:underline flex items-center gap-1 cursor-pointer group"
            >
              <span>Explore All Experiences</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredActivities.map(activity => (
              <EventCard key={activity.id} activity={activity} />
            ))}
          </div>
        </section>

        {/* Section 4: Cultural Map & Heritage Explorer Banner */}
        <section className="bg-[#2D3436] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-white relative overflow-hidden border border-[#2D3436] shadow-sm">
          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest mb-3">
              <Compass className="w-3.5 h-3.5 text-[#D35400]" />
              <span>Interactive Geolocation</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              The Nepal Cultural Map
            </h3>
            <p className="text-xs sm:text-sm text-[#B2BEC3] mt-2 leading-relaxed">
              Explore festivals, temple trusts, acoustic venues, and artisan guilds across all 7 provinces of Nepal on a unified spatial interface.
            </p>
          </div>

          <button
            onClick={() => setCurrentView('map')}
            className="px-6 py-3 bg-white hover:bg-[#F8F5F2] text-[#2D3436] rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg transition-all z-10 shrink-0 cursor-pointer flex items-center gap-2"
          >
            <Compass className="w-4 h-4 text-[#D35400]" />
            <span>Open Culture Map</span>
          </button>
        </section>

        {/* Section 5: Cultural Knowledge & Living Heritage Directory Explorer */}
        <section id="cultural-encyclopedia-section" className="bg-[#F8F5F2] rounded-3xl p-6 sm:p-8 border border-[#E6E0D8]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <span className="text-[10px] font-bold text-[#D35400] uppercase tracking-widest">
                Authentic Heritage Archive
              </span>
              <h2 className="font-extrabold text-2xl sm:text-3xl text-[#2D3436] tracking-tight mt-1">
                Discover Nepali Cultural Traditions
              </h2>
              <p className="text-xs sm:text-sm text-[#636E72] max-w-xl mt-1 leading-relaxed">
                Learn the history, sacred significance, instruments, and etiquette of Nepal’s diverse communities.
              </p>
            </div>

            <button
              onClick={() => setCurrentView('culture')}
              className="text-xs font-bold text-[#D35400] uppercase tracking-wider hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Browse All Guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CULTURAL_HERITAGE_ENTRIES.slice(0, 3).map(entry => (
              <div
                key={entry.id}
                onClick={() => {
                  setSelectedHeritageId(entry.id);
                  setCurrentView('heritage-detail');
                }}
                className="bg-white rounded-2xl p-4 border border-[#E6E0D8] shadow-2xs hover:shadow-md hover:border-[#D35400] transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-16/10 rounded-xl overflow-hidden mb-3 bg-[#F1EDE9] relative">
                    <img
                      src={entry.image}
                      alt={entry.nameEnglish}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#2D3436]/90 backdrop-blur-xs text-white rounded text-[9px] font-bold uppercase tracking-wider">
                      {entry.category}
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-bold text-base text-[#2D3436] group-hover:text-[#D35400] transition-colors">
                      {entry.nameEnglish}
                    </h3>
                  </div>
                  <p className="text-xs text-[#D35400] font-medium mt-0.5">{entry.nameNepali}</p>

                  <p className="text-xs text-[#636E72] mt-2 line-clamp-2 leading-relaxed">
                    {entry.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6E0D8] flex items-center justify-between text-[11px] text-[#636E72]">
                  <span className="truncate">📍 {entry.region}</span>
                  <span className="font-bold text-[#D35400] uppercase tracking-wider flex items-center gap-0.5">
                    Read Guide <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6: Volunteer for Cultural Preservation */}
        {allVolunteerCalls.length > 0 && (
          <section id="volunteer-section" className="bg-[#2E7D32] text-white rounded-3xl p-6 sm:p-8 border border-[#2E7D32] shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest">
                  Community Heritage Stewardship
                </span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-white tracking-tight mt-1">
                  Volunteer with Cultural Trusts & Guilds
                </h2>
                <p className="text-xs sm:text-sm text-white/80 max-w-xl mt-1 leading-relaxed">
                  Support traditional festival coordination, heritage translations, visitor hospitality, and eco-conservation.
                </p>
              </div>

              <button
                onClick={() => {
                  setParticipateActiveTab('volunteer');
                  setCurrentView('participate');
                }}
                className="px-5 py-2 bg-white hover:bg-[#F8F5F2] text-[#2E7D32] text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-sm"
              >
                All Volunteer Roles
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allVolunteerCalls.slice(0, 2).map(({ activity, req }) => (
                <div
                  key={req.id}
                  className="bg-white/10 border border-white/20 rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-white uppercase tracking-wider text-[11px]">{req.roleName}</span>
                      <span className="text-white/80 text-[10px] uppercase font-semibold">⏱ {req.hoursPerDay}</span>
                    </div>
                    <p className="text-xs text-white/90 font-medium">
                      Event: {activity.title} ({activity.venue}, {activity.district})
                    </p>

                    <div className="mt-3 space-y-1 text-[11px] text-white/90 bg-black/20 p-2.5 rounded-xl border border-white/10">
                      <span className="font-bold text-white">Volunteer Support:</span>
                      <ul className="list-disc list-inside space-y-0.5">
                        {req.perks.map((p: string, i: number) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/15 flex justify-end">
                    <button
                      onClick={() => handleApplyVolunteer(activity, req)}
                      className="px-4 py-1.5 bg-white hover:bg-[#F8F5F2] text-[#2E7D32] text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                    >
                      Join as Volunteer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 7: Trust & Authenticity Guarantee */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E6E0D8] text-[#2D3436] shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#F8F5F2] border border-[#E6E0D8] text-[#D35400] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-[#2D3436] text-sm">Verified Organizers & Gurus</h4>
                <p className="text-xs text-[#636E72] mt-1 leading-relaxed">
                  Community trusts and master practitioners undergo authentication checks to safeguard living traditions.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#F8F5F2] border border-[#E6E0D8] text-[#2E7D32] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-[#2D3436] text-sm">Ethical & Direct Participation</h4>
                <p className="text-xs text-[#636E72] mt-1 leading-relaxed">
                  Workshop fees and artist honorariums go straight to practitioners, guthis, and preservation guilds.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#F8F5F2] border border-[#E6E0D8] text-[#2D3436] flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-[#2D3436] text-sm">Nationwide Coverage</h4>
                <p className="text-xs text-[#636E72] mt-1 leading-relaxed">
                  Discover cultural activities spanning mountain, hill, and Terai communities across all 7 provinces of Nepal.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
