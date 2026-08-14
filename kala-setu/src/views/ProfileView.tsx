import React, { useState, useEffect } from 'react';
import {
  User,
  Heart,
  Ticket,
  Music,
  ShieldCheck,
  MapPin,
  Calendar,
  Sparkles,
  ExternalLink,
  Edit2,
  CheckCircle2,
  Clock,
  ArrowRight,
  Bell,
  HeartHandshake,
  LogOut,
  Mail,
  Phone,
  Layers,
  Building2,
  HelpCircle,
  Eye,
  Trash2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventCard } from '../components/EventCard';
import { POPULAR_DISTRICTS, PROVINCES_OF_NEPAL, DEMO_ACCOUNTS } from '../data/mockData';
import { UserRole } from '../types';

export const ProfileView: React.FC = () => {
  const {
    user,
    setUser,
    updateUserProfile,
    activities,
    registrations,
    performerApplications,
    volunteerApplications,
    savedEventIds,
    activeProfileTab,
    setActiveProfileTab,
    setCurrentView,
    setActiveModal,
    setModalTargetData,
    activeRole,
    setActiveRole,
    logout,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'passes' | 'saved' | 'performer_portfolio' | 'volunteer_status' | 'settings'>('passes');

  // Sync activeTab with activeProfileTab from context
  useEffect(() => {
    if (activeProfileTab) {
      setActiveTab(activeProfileTab);
    }
  }, [activeProfileTab]);

  // Edit user state
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [district, setDistrict] = useState(user?.locationPref || 'Kathmandu Valley');
  const [bio, setBio] = useState(user?.performerProfile?.bio || '');
  const [role, setRole] = useState<UserRole>(user?.currentRole || 'general');
  const [performerDiscipline, setPerformerDiscipline] = useState(user?.performerProfile?.discipline || 'Traditional Sarangi & Classical Vocals');
  const [performerExperience, setPerformerExperience] = useState(user?.performerProfile?.experienceLevel || 'Practitioner (3-7 yrs)');
  const [sampleVideoUrl, setSampleVideoUrl] = useState(user?.performerProfile?.mediaPortfolio?.[0]?.url || 'https://youtube.com/watch?v=sarangi_kathmandu_sample');
  const [sampleTitle, setSampleTitle] = useState(user?.performerProfile?.mediaPortfolio?.[0]?.title || 'Traditional Malshree Dhun Repertoire');

  // Sync edit form if user state changes
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      setDistrict(user.locationPref || 'Kathmandu Valley');
      setBio(user.performerProfile?.bio || '');
      setRole(user.currentRole || 'general');
      if (user.performerProfile) {
        setPerformerDiscipline(user.performerProfile.discipline || '');
        setPerformerExperience(user.performerProfile.experienceLevel || 'Practitioner (3-7 yrs)');
      }
    }
  }, [user]);

  const safeSavedIds = Array.isArray(savedEventIds) ? savedEventIds : [];
  const savedActivities = activities.filter(a => safeSavedIds.includes(a.id));

  const handleTabChange = (tabId: 'passes' | 'saved' | 'performer_portfolio' | 'volunteer_status' | 'settings') => {
    setActiveTab(tabId);
    if (tabId !== 'volunteer_status') {
      setActiveProfileTab(tabId as any);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name,
      email,
      phone,
      locationPref: district,
      currentRole: role,
      performerProfile: role === 'performer' || user.performerProfile ? {
        discipline: performerDiscipline,
        skills: user.performerProfile?.skills || ['Traditional Arts'],
        experienceLevel: performerExperience as any,
        bio: bio || user.performerProfile?.bio || 'Cultural practitioner registered on Kala Setu.',
        performanceHistory: user.performerProfile?.performanceHistory || [],
        mediaPortfolio: [
          {
            type: 'video',
            url: sampleVideoUrl,
            title: sampleTitle
          }
        ],
        availabilityStatus: user.performerProfile?.availabilityStatus || 'Available for Bookings',
        location: district,
        isVerifiedPractitioner: user.performerProfile?.isVerifiedPractitioner || false,
        publicContact: true
      } : undefined
    });
  };

  const handleOpenTicketModal = (reg: any) => {
    const act = activities.find(a => a.id === reg.eventId) || activities[0];
    setModalTargetData({ activity: act, registration: reg });
    setActiveModal('ticket_pass');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* User Profile Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E0D8] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="relative">
              <img
                src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                alt={user.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-[#D35400]/40 shadow-sm"
              />
              <span className="absolute -bottom-1.5 -right-1.5 px-2.5 py-0.5 bg-[#D35400] text-white rounded-full text-[10px] font-bold uppercase tracking-wider shadow-xs">
                {user.currentRole || 'general'}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-serif font-extrabold text-2xl text-[#2D3436]">{user.name}</h1>
                {user.performerProfile?.isVerifiedPractitioner && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D35400] bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Practitioner</span>
                  </span>
                )}
                {user.currentRole === 'organizer' && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Heritage Organizer</span>
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#636E72]">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D35400]" />
                  <span>{user.locationPref || 'Nepal'}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-stone-400" />
                  <span>{user.email}</span>
                </span>
                {user.phone && (
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-stone-400" />
                    <span>{user.phone}</span>
                  </span>
                )}
              </div>

              <p className="text-xs text-[#636E72] max-w-xl pt-1">
                {user.performerProfile?.bio || 'Cultural practitioner actively participating in Nepal’s living heritage traditions.'}
              </p>
            </div>
          </div>

          {/* Quick Action Hub */}
          <div className="flex flex-row md:flex-col items-center md:items-end gap-2 w-full md:w-auto justify-between md:justify-start pt-3 md:pt-0 border-t md:border-t-0 border-[#E6E0D8]">
            <button
              onClick={() => handleTabChange('settings')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#FAF7F2] hover:bg-[#F1EDE9] text-[#2D3436] border border-[#E6E0D8] rounded-xl text-xs font-semibold transition-all cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5 text-[#D35400]" />
              <span>Edit Profile</span>
            </button>

            <button
              onClick={logout}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-semibold transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Profile Tabs Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          {[
            { id: 'passes', label: `My Ticket Passes (${registrations.length})`, icon: Ticket },
            { id: 'saved', label: `Saved Events (${savedActivities.length})`, icon: Heart },
            { id: 'performer_portfolio', label: `Performer Auditions (${performerApplications.length})`, icon: Music },
            { id: 'volunteer_status', label: `Volunteer Calls (${volunteerApplications.length})`, icon: HeartHandshake },
            { id: 'settings', label: 'Account Settings', icon: Edit2 }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`profile-tab-${tab.id}`}
                onClick={() => handleTabChange(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#D35400] text-white shadow-xs'
                    : 'bg-white text-[#2D3436] hover:bg-[#F8F5F2] border border-[#E6E0D8]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: MY PASSES */}
        {activeTab === 'passes' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif font-bold text-xl text-[#2D3436]">
                  Your Cultural Entry Passes
                </h2>
                <p className="text-xs text-[#636E72]">
                  Present your verified QR entry pass at venue entrances across Nepal.
                </p>
              </div>
              <button
                onClick={() => setCurrentView('explore')}
                className="text-xs font-bold text-[#D35400] hover:underline cursor-pointer"
              >
                + Register for More Events
              </button>
            </div>

            {registrations.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#E6E0D8] space-y-3">
                <Ticket className="w-12 h-12 text-stone-300 mx-auto" />
                <h3 className="font-serif font-bold text-lg text-[#2D3436]">No active passes yet</h3>
                <p className="text-xs text-[#636E72] max-w-sm mx-auto">
                  Explore masterclasses, workshops, and festivals to register and claim your verified ticket passes.
                </p>
                <button
                  onClick={() => setCurrentView('explore')}
                  className="px-5 py-2.5 bg-[#D35400] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs cursor-pointer hover:bg-[#B94600]"
                >
                  Explore Opportunities
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {registrations.map(reg => (
                  <div
                    key={reg.id}
                    className="bg-white rounded-2xl p-5 border border-[#E6E0D8] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-[#D35400] bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                          {reg.ticketCode}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase">
                          {reg.status}
                        </span>
                      </div>

                      <h3 className="font-serif font-bold text-base text-[#2D3436]">{reg.eventTitle}</h3>

                      <div className="p-3 bg-[#FAF7F2] rounded-xl text-xs space-y-1.5 text-[#636E72] border border-[#E6E0D8]">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#D35400] shrink-0" />
                          <span>{reg.eventVenue || reg.venue || 'Kathmandu'}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#D35400] shrink-0" />
                          <span>{reg.eventDate}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-[#636E72]">
                          <span>Tickets: {reg.ticketCount || 1} • Total Paid: NPR {reg.totalPaidNPR || 0}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E6E0D8]/60 flex items-center justify-between">
                      <span className="text-[11px] text-[#636E72]">Pass for: <strong>{reg.userName}</strong></span>
                      <button
                        onClick={() => handleOpenTicketModal(reg)}
                        className="px-4 py-2 bg-[#D35400] hover:bg-[#B94600] text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-2xs"
                      >
                        View QR Pass
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SAVED EVENTS */}
        {activeTab === 'saved' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif font-bold text-xl text-[#2D3436]">Saved Cultural Opportunities</h2>
                <p className="text-xs text-[#636E72]">
                  Keep track of workshops, auditions, and festivals you wish to attend.
                </p>
              </div>
              <button
                onClick={() => setCurrentView('explore')}
                className="text-xs font-bold text-[#D35400] hover:underline cursor-pointer"
              >
                + Browse More
              </button>
            </div>

            {savedActivities.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#E6E0D8] space-y-3">
                <Heart className="w-12 h-12 text-stone-300 mx-auto" />
                <h3 className="font-serif font-bold text-lg text-[#2D3436]">No saved events</h3>
                <p className="text-xs text-[#636E72] max-w-sm mx-auto">
                  Click the bookmark or heart icon on any cultural activity to save it here for quick access.
                </p>
                <button
                  onClick={() => setCurrentView('explore')}
                  className="px-5 py-2.5 bg-[#D35400] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs cursor-pointer hover:bg-[#B94600]"
                >
                  Explore Events
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedActivities.map(act => (
                  <EventCard key={act.id} activity={act} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PERFORMER PORTFOLIO & AUDITIONS */}
        {activeTab === 'performer_portfolio' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Portfolio Overview Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E0D8] shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Music className="w-5 h-5 text-[#D35400]" />
                  <h2 className="font-serif font-bold text-xl text-[#2D3436]">
                    Traditional Artist & Performer Repertoire
                  </h2>
                </div>
                <span className="text-xs px-3 py-1 bg-amber-100 text-amber-900 font-bold rounded-full border border-amber-300 self-start sm:self-auto">
                  Verified Practitioner Profile
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#E6E0D8]">
                  <span className="text-[#636E72] font-bold uppercase text-[10px] block">Primary Discipline</span>
                  <span className="font-bold text-[#2D3436] text-sm mt-0.5 block">{user.performerProfile?.discipline || 'Sarangi & Folk Vocals'}</span>
                </div>
                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#E6E0D8]">
                  <span className="text-[#636E72] font-bold uppercase text-[10px] block">Experience Level</span>
                  <span className="font-bold text-[#2D3436] text-sm mt-0.5 block">{user.performerProfile?.experienceLevel || 'Practitioner (3-7 yrs)'}</span>
                </div>
                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#E6E0D8]">
                  <span className="text-[#636E72] font-bold uppercase text-[10px] block">Casting Status</span>
                  <span className="font-bold text-emerald-800 text-sm mt-0.5 block">{user.performerProfile?.availabilityStatus || 'Available for Bookings'}</span>
                </div>
              </div>

              {/* Media Portfolio Links */}
              <div className="text-xs space-y-2 pt-2 border-t border-[#E6E0D8]">
                <span className="text-[#636E72] font-bold uppercase text-[10px] block">Showcase Audio / Video Sample</span>
                <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E6E0D8] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Music className="w-4 h-4 text-[#D35400]" />
                    <span className="font-bold text-[#2D3436]">{user.performerProfile?.mediaPortfolio?.[0]?.title || 'Sarangi Resonance Sample'}</span>
                  </div>
                  <a
                    href={user.performerProfile?.mediaPortfolio?.[0]?.url || 'https://youtube.com/watch?v=sarangi_kathmandu_sample'}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#D35400] font-bold hover:underline flex items-center gap-1"
                  >
                    <span>Listen / Watch</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Submitted Auditions Tracker */}
            <div className="bg-white rounded-3xl p-6 border border-[#E6E0D8] shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-lg text-[#2D3436]">Your Submitted Audition Applications</h3>
                <button
                  onClick={() => setCurrentView('participate')}
                  className="text-xs font-bold text-[#D35400] hover:underline cursor-pointer"
                >
                  + Apply to Open Calls
                </button>
              </div>

              {performerApplications.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#636E72] space-y-2">
                  <Music className="w-8 h-8 text-stone-300 mx-auto" />
                  <p>You haven't submitted any audition applications yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {performerApplications.map(app => (
                    <div key={app.id} className="p-4 rounded-2xl border border-[#E6E0D8] bg-[#FAF7F2] text-xs space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-sm text-[#2D3436]">{app.roleName}</h4>
                          <p className="text-[#636E72] font-medium">Event: <strong>{app.eventTitle}</strong></p>
                        </div>
                        <span
                          className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                            app.status === 'shortlisted'
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : app.status === 'accepted'
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                              : app.status === 'declined'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-stone-200 text-stone-800'
                          }`}
                        >
                          Status: {app.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#636E72]">Applied on: {app.appliedAt}</p>
                      {app.organizerNotes && (
                        <div className="p-2.5 bg-white rounded-xl border border-[#E6E0D8] text-[11px] text-stone-700">
                          <strong>Organizer Feedback:</strong> {app.organizerNotes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: VOLUNTEER STEWARDSHIP APPLICATIONS */}
        {activeTab === 'volunteer_status' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E0D8] shadow-xs space-y-5 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif font-bold text-xl text-[#2D3436]">
                  Volunteer Stewardship & Community Calls
                </h2>
                <p className="text-xs text-[#636E72]">
                  Track the status of your volunteer and hospitality applications for cultural events.
                </p>
              </div>
              <button
                onClick={() => setCurrentView('participate')}
                className="text-xs font-bold text-[#D35400] hover:underline cursor-pointer"
              >
                + Find Volunteer Roles
              </button>
            </div>

            {volunteerApplications.length === 0 ? (
              <div className="p-10 text-center text-xs text-[#636E72] space-y-2">
                <HeartHandshake className="w-10 h-10 text-stone-300 mx-auto" />
                <p className="font-semibold text-stone-700">No volunteer applications submitted yet</p>
                <p>Support our living traditions by offering stage coordination, hospitality, or documentation assistance.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {volunteerApplications.map(vol => (
                  <div key={vol.id} className="p-4 rounded-2xl border border-[#E6E0D8] bg-[#FAF7F2] text-xs space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-sm text-[#2D3436]">{vol.roleName}</h4>
                        <p className="text-[#636E72]">Event: <strong>{vol.eventTitle}</strong></p>
                      </div>
                      <span className="text-[10px] px-2.5 py-1 rounded-full font-bold uppercase bg-teal-100 text-teal-900 border border-teal-200">
                        {vol.status || 'Submitted'}
                      </span>
                    </div>
                    <p className="text-stone-700 italic bg-white p-2.5 rounded-xl border border-[#E6E0D8]">
                      "{vol.motivation}"
                    </p>
                    <p className="text-[10px] text-[#636E72]">Availability: {vol.availability}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: ACCOUNT SETTINGS & EDIT PROFILE */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E0D8] shadow-xs space-y-6 animate-in fade-in duration-200">
            <div>
              <h2 className="font-serif font-bold text-xl text-[#2D3436]">Update Profile & Cultural Identity</h2>
              <p className="text-xs text-[#636E72] mt-0.5">
                Keep your contact info, location preferences, and practitioner credentials up to date.
              </p>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#2D3436] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800 focus:outline-none focus:border-[#D35400]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#2D3436] mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800 focus:outline-none focus:border-[#D35400]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#2D3436] mb-1">Phone Number (+977)</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800 focus:outline-none focus:border-[#D35400]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#2D3436] mb-1">Primary District / Region</label>
                  <select
                    value={district}
                    onChange={e => setDistrict(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800 font-medium focus:outline-none focus:border-[#D35400]"
                  >
                    {POPULAR_DISTRICTS.map(d => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#2D3436] mb-1">Account Mode / Role</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'general', label: 'Cultural Explorer', desc: 'Attending events & workshops' },
                    { id: 'performer', label: 'Traditional Performer', desc: 'Auditioning & performing' },
                    { id: 'organizer', label: 'Heritage Organizer', desc: 'Publishing & managing events' }
                  ].map(r => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id as any)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        role === r.id
                          ? 'border-[#D35400] bg-amber-50/60 font-bold'
                          : 'border-[#E6E0D8] bg-[#FAF7F2]'
                      }`}
                    >
                      <p className="font-bold text-xs text-[#2D3436]">{r.label}</p>
                      <p className="text-[10px] text-[#636E72] mt-0.5">{r.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#2D3436] mb-1">Bio / Cultural Background</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  placeholder="Share a short note about your cultural art form, heritage interests, or training..."
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800 focus:outline-none focus:border-[#D35400]"
                />
              </div>

              {/* Performer Specific Details */}
              {(role === 'performer' || user.performerProfile) && (
                <div className="pt-3 border-t border-[#E6E0D8] space-y-3">
                  <h3 className="font-serif font-bold text-sm text-[#2D3436]">Artist & Practitioner Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-[#2D3436] mb-1">Discipline & Instruments</label>
                      <input
                        type="text"
                        value={performerDiscipline}
                        onChange={e => setPerformerDiscipline(e.target.value)}
                        placeholder="e.g. Sarangi, Madal, Charya Nritya"
                        className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#2D3436] mb-1">Experience Level</label>
                      <select
                        value={performerExperience}
                        onChange={e => setPerformerExperience(e.target.value as any)}
                        className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl"
                      >
                        <option value="Emerging (1-3 yrs)">Emerging (1-3 yrs)</option>
                        <option value="Practitioner (3-7 yrs)">Practitioner (3-7 yrs)</option>
                        <option value="Senior Guru / Master (8+ yrs)">Senior Guru / Master (8+ yrs)</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-[#2D3436] mb-1">Sample Performance Media Link</label>
                      <input
                        type="text"
                        value={sampleVideoUrl}
                        onChange={e => setSampleVideoUrl(e.target.value)}
                        placeholder="https://youtube.com/watch?v=..."
                        className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-4 flex items-center justify-between border-t border-[#E6E0D8]">
                <button
                  type="button"
                  onClick={() => setCurrentView('auth')}
                  className="text-xs font-semibold text-[#636E72] hover:text-[#2D3436] underline cursor-pointer"
                >
                  Switch Demo Account
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#D35400] hover:bg-[#B94600] text-white font-bold uppercase tracking-wider rounded-xl text-xs shadow-md cursor-pointer transition-all"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
