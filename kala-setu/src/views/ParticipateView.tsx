import React from 'react';
import {
  Sparkles,
  Eye,
  BookOpen,
  Music,
  Users,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventCard } from '../components/EventCard';
import { ParticipationType } from '../types';

export const ParticipateView: React.FC = () => {
  const {
    participateActiveTab,
    setParticipateActiveTab,
    activities,
    setSelectedEventId,
    setCurrentView,
    setActiveModal,
    setModalTargetData
  } = useApp();

  const attendActivities = activities.filter(a => Array.isArray(a.participationTypes) && a.participationTypes.includes('attend'));
  const learnActivities = activities.filter(a => Array.isArray(a.participationTypes) && a.participationTypes.includes('learn'));

  // Extract performer callouts
  const performerCalls: { activity: typeof activities[0]; req: any }[] = [];
  activities.forEach(act => {
    if (act.performerRequirements) {
      act.performerRequirements.forEach(req => {
        performerCalls.push({ activity: act, req });
      });
    }
  });

  // Extract volunteer callouts
  const volunteerCalls: { activity: typeof activities[0]; req: any }[] = [];
  activities.forEach(act => {
    if (act.volunteerRequirements) {
      act.volunteerRequirements.forEach(req => {
        volunteerCalls.push({ activity: act, req });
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

  const tabs: { id: ParticipationType; label: string; icon: any; count: number; desc: string }[] = [
    {
      id: 'attend',
      label: 'Attend & Watch',
      icon: Eye,
      count: attendActivities.length,
      desc: 'Experience living Jatras, folk theatre, public festivals & sacred concerts'
    },
    {
      id: 'learn',
      label: 'Learn & Train',
      icon: BookOpen,
      count: learnActivities.length,
      desc: 'Join masterclasses, beginner workshops & apprentice under cultural gurus'
    },
    {
      id: 'perform',
      label: 'Perform & Audition',
      icon: Music,
      count: performerCalls.length,
      desc: 'Open casting calls seeking traditional dancers, folk players & vocalists'
    },
    {
      id: 'volunteer',
      label: 'Volunteer for Heritage',
      icon: Users,
      count: volunteerCalls.length,
      desc: 'Support festival coordination, heritage translations & community stewardship'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FBF9F5] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-red-950 text-white rounded-3xl p-6 sm:p-10 border border-stone-800 shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Direct Cultural Engagement</span>
            </div>
            <h1 className="font-serif font-extrabold text-3xl sm:text-4xl text-stone-100 leading-tight">
              Participate in Nepali Living Culture
            </h1>
            <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
              Culture is not merely observed in museums — it lives when people attend, learn, perform, and volunteer together across our communities.
            </p>
          </div>
        </div>

        {/* 4 Pillars Tab Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = participateActiveTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`participate-tab-${tab.id}`}
                onClick={() => setParticipateActiveTab(tab.id)}
                className={`text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-white border-red-800 shadow-lg ring-2 ring-red-700/20'
                    : 'bg-white/80 hover:bg-white border-stone-200 hover:border-amber-300 shadow-2xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isActive
                          ? 'bg-red-800 text-white'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-red-100 text-red-900'
                          : 'bg-stone-100 text-stone-600'
                      }`}
                    >
                      {tab.count} Active
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-base text-stone-900">{tab.label}</h3>
                  <p className="text-xs text-stone-500 mt-1 leading-relaxed">{tab.desc}</p>
                </div>

                <div className="mt-4 pt-2 border-t border-stone-100 flex items-center justify-between text-xs font-bold">
                  <span className={isActive ? 'text-red-800' : 'text-stone-400'}>
                    {isActive ? 'Viewing Opportunities' : 'Switch Tab'}
                  </span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 transition-transform ${
                      isActive ? 'text-red-800 translate-x-1' : 'text-stone-400'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Tab 1: ATTEND */}
        {participateActiveTab === 'attend' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif font-bold text-xl text-stone-900">
                  Cultural Performances & Public Festivals
                </h2>
                <p className="text-xs text-stone-600">
                  Spectator-friendly traditional events open for public viewing across Nepal.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {attendActivities.map(activity => (
                <EventCard key={activity.id} activity={activity} />
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: LEARN */}
        {participateActiveTab === 'learn' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif font-bold text-xl text-stone-900">
                  Workshops & Masterclasses (Guru-Shishya Circles)
                </h2>
                <p className="text-xs text-stone-600">
                  Hands-on training in traditional dance, folk instruments, Mithila painting, and Newar percussion.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {learnActivities.map(activity => (
                <EventCard key={activity.id} activity={activity} />
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: PERFORM */}
        {participateActiveTab === 'perform' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0">
                  <Music className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-amber-950">
                    Are you a Traditional Musician or Dancer?
                  </h3>
                  <p className="text-xs text-amber-900/80 mt-0.5">
                    Create a Cultural Performer Profile in Sanskriti to receive direct casting alerts and apply with one click.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCurrentView('profile')}
                className="px-4 py-2 bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold rounded-xl shrink-0 cursor-pointer shadow-xs"
              >
                Manage Performer Profile
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {performerCalls.map(({ activity, req }) => (
                <div
                  key={req.id}
                  className="bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-lg transition-all p-5 flex flex-col justify-between group"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                        {req.discipline}
                      </span>
                      <span className="text-[11px] text-stone-500 font-semibold">
                        {req.countNeeded - req.countFilled} of {req.countNeeded} spots open
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-red-800 transition-colors">
                      {req.roleName}
                    </h3>

                    <p className="text-xs text-stone-600 mt-1 font-medium">
                      Event: <strong className="text-stone-800">{activity.title}</strong>
                    </p>

                    {/* Requirements box */}
                    <div className="mt-4 p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2 text-xs">
                      <div>
                        <span className="text-stone-400 block text-[10px] uppercase font-bold">Compensation</span>
                        <span className="font-bold text-amber-900">{req.compensation}</span>
                      </div>
                      <div>
                        <span className="text-stone-400 block text-[10px] uppercase font-bold">Audition Requirements</span>
                        <ul className="list-disc list-inside text-stone-600 text-[11px] mt-0.5 space-y-0.5">
                          {req.requirements.map((r: string, idx: number) => (
                            <li key={idx}>{r}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex justify-between border-t border-stone-200 pt-1.5 text-[11px]">
                        <span className="text-stone-500">Deadline:</span>
                        <span className="font-bold text-red-800">{req.applicationDeadline}</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer CTA */}
                  <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                    <div className="text-[11px] text-stone-500 truncate">
                      📍 {activity.venue}
                    </div>
                    <button
                      onClick={() => handleApplyPerformer(activity, req)}
                      className="px-4 py-2 bg-gradient-to-r from-red-800 to-amber-800 hover:from-red-900 hover:to-amber-900 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer transition-all shrink-0"
                    >
                      Apply to Perform
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: VOLUNTEER */}
        {participateActiveTab === 'volunteer' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif font-bold text-xl text-stone-900">
                  Volunteer & Community Heritage Stewardship
                </h2>
                <p className="text-xs text-stone-600">
                  Contribute your energy, language skills, hospitality, and event coordination to support indigenous traditions.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {volunteerCalls.map(({ activity, req }) => (
                <div
                  key={req.id}
                  className="bg-white rounded-2xl border border-teal-200 shadow-sm hover:shadow-lg transition-all p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-900 border border-teal-200">
                        Heritage Volunteer
                      </span>
                      <span className="text-[11px] text-teal-800 font-semibold">
                        ⏱ {req.hoursPerDay}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-lg text-stone-900">
                      {req.roleName}
                    </h3>

                    <p className="text-xs text-stone-600 mt-1">
                      Event: <strong className="text-stone-800">{activity.title}</strong>
                    </p>

                    <div className="mt-4 p-3 bg-teal-50/70 rounded-xl border border-teal-100 space-y-2 text-xs">
                      <div>
                        <span className="text-teal-800 font-bold block text-[11px]">Volunteer Perks & Certificate:</span>
                        <ul className="list-disc list-inside text-stone-700 text-[11px] mt-0.5 space-y-0.5">
                          {req.perks.map((p: string, idx: number) => (
                            <li key={idx}>{p}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="text-stone-500 font-medium block text-[11px]">Key Requirements:</span>
                        <ul className="list-disc list-inside text-stone-600 text-[11px] mt-0.5">
                          {req.requirements.map((r: string, idx: number) => (
                            <li key={idx}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                    <div className="text-[11px] text-stone-500 truncate">
                      📍 {activity.district}
                    </div>
                    <button
                      onClick={() => handleApplyVolunteer(activity, req)}
                      className="px-4 py-2 bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer transition-all shrink-0"
                    >
                      Join as Volunteer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
