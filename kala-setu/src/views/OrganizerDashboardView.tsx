import React, { useState } from 'react';
import {
  PlusCircle,
  Calendar,
  Users,
  Music,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  Ticket,
  Search,
  Sparkles,
  FileText,
  AlertCircle,
  Edit,
  Trash2,
  ExternalLink,
  Filter,
  Check,
  Building2,
  TrendingUp,
  UserCheck,
  MessageSquare
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActivityCategory, CulturalActivity, PerformerApplication, SkillLevel } from '../types';
import { ACTIVITY_CATEGORIES, POPULAR_DISTRICTS, PROVINCES_OF_NEPAL } from '../data/mockData';

export const OrganizerDashboardView: React.FC = () => {
  const {
    activities,
    addActivity,
    updateActivity,
    deleteActivity,
    registrations,
    performerApplications,
    updatePerformerApplicationStatus,
    volunteerApplications,
    updateVolunteerApplicationStatus,
    user,
    setSelectedEventId,
    setCurrentView,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'create' | 'events' | 'performers' | 'volunteers' | 'profile'>('overview');

  // Search and filter in events
  const [eventSearchQuery, setEventSearchQuery] = useState('');
  const [eventCategoryFilter, setEventCategoryFilter] = useState('all');

  // Performer filter
  const [performerStatusFilter, setPerformerStatusFilter] = useState('all');

  // Volunteer filter
  const [volunteerStatusFilter, setVolunteerStatusFilter] = useState('all');

  // Edit Event state
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editVenue, setEditVenue] = useState('');
  const [editCapacity, setEditCapacity] = useState(50);
  const [editPriceAmount, setEditPriceAmount] = useState(0);

  // New Event Form State
  const [newTitle, setNewTitle] = useState('');
  const [newTagline, setNewTagline] = useState('');
  const [newCategory, setNewCategory] = useState<ActivityCategory>('Traditional Dance');
  const [newAbout, setNewAbout] = useState('');
  const [newVenue, setNewVenue] = useState('');
  const [newDistrict, setNewDistrict] = useState('Kathmandu');
  const [newProvince, setNewProvince] = useState('Bagmati Province');
  const [newStartDate, setNewStartDate] = useState('2026-09-10');
  const [newEndDate, setNewEndDate] = useState('2026-09-10');
  const [newStartTime, setNewStartTime] = useState('10:00 AM');
  const [newEndTime, setNewEndTime] = useState('4:00 PM');
  const [newPriceType, setNewPriceType] = useState<'free' | 'paid'>('free');
  const [newPriceAmount, setNewPriceAmount] = useState(0);
  const [newCapacity, setNewCapacity] = useState(50);
  const [newDeadline, setNewDeadline] = useState('2026-09-08');
  const [newCoverImage, setNewCoverImage] = useState('https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80');
  const [newAudience, setNewAudience] = useState('Youth, Students & Cultural Enthusiasts');
  const [newSkillLevel, setNewSkillLevel] = useState<SkillLevel>('beginner');

  // Cultural Context fields
  const [newTraditionName, setNewTraditionName] = useState('');
  const [newCommunity, setNewCommunity] = useState('');
  const [newSignificance, setNewSignificance] = useState('');

  // Performer callout toggle
  const [enablePerformerCall, setEnablePerformerCall] = useState(false);
  const [perfRoleName, setPerfRoleName] = useState('Traditional Folk Dancer / Instrumentalist');
  const [perfDiscipline, setPerfDiscipline] = useState('Traditional Dance');
  const [perfCount, setPerfCount] = useState(4);
  const [perfCompensation, setPerfCompensation] = useState('Honorarium: NPR 5,000 + Certificate');

  // Volunteer callout toggle
  const [enableVolunteerCall, setEnableVolunteerCall] = useState(false);
  const [volRoleName, setVolRoleName] = useState('Heritage Hospitality & Stage Assistant');
  const [volCount, setVolCount] = useState(3);
  const [volHours, setVolHours] = useState('4 hours / day');

  // Calculate analytics
  const totalRegistrations = registrations.length;
  const totalPerformerApps = performerApplications.length;
  const totalVolunteerApps = volunteerApplications.length;

  // Filtered Events list
  const filteredEvents = activities.filter(a => {
    const matchesSearch = !eventSearchQuery || a.title.toLowerCase().includes(eventSearchQuery.toLowerCase()) || a.venue.toLowerCase().includes(eventSearchQuery.toLowerCase());
    const matchesCat = eventCategoryFilter === 'all' || a.category === eventCategoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleCreateEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newTitle.trim()) {
      showToast('Please provide an event title');
      return;
    }

    addActivity({
      title: newTitle,
      slug: newTitle.toLowerCase().replace(/\s+/g, '-'),
      tagline: newTagline || 'Authentic Nepali living heritage experience',
      category: newCategory,
      participationTypes: [
        'attend',
        'learn',
        ...(enablePerformerCall ? (['perform'] as any) : []),
        ...(enableVolunteerCall ? (['volunteer'] as any) : [])
      ],
      coverImage: newCoverImage,
      galleryImages: [newCoverImage],
      venue: newVenue || 'Patan Durbar Square Museum',
      address: `${newVenue || 'Patan Durbar Square'}, ${newDistrict}`,
      municipality: `${newDistrict} Municipality`,
      district: newDistrict,
      province: newProvince,
      coordinates: { lat: 27.7172, lng: 85.324 },
      isOnline: false,
      startDate: newStartDate,
      endDate: newEndDate,
      startTime: newStartTime,
      endTime: newEndTime,
      registrationDeadline: newDeadline,
      priceType: newPriceType,
      priceAmountNPR: newPriceType === 'free' ? 0 : Number(newPriceAmount),
      capacityTotal: Number(newCapacity),
      registeredCount: 0,
      skillLevel: newSkillLevel,
      audienceType: newAudience,
      about: newAbout || 'Immersive traditional cultural celebration and workshop in Nepal.',
      highlights: [
        'Authentic cultural presentation with verified master practitioners',
        'Direct participatory workshop segment with traditional instruments',
        'Interactive audience dialogue & etiquette reflection'
      ],
      culturalContext: {
        traditionName: newTraditionName || newTitle,
        communityOrRegion: newCommunity || newDistrict,
        significanceSummary: newSignificance || newTagline || 'Preserving centuries-old cultural customs.',
        historicalOrigin: 'Preserved living heritage of Nepal.',
        culturalEtiquette: [
          'Please respect the sacred floor and ceremonial instructions'
        ],
        verifiedSource: 'Submitted via Kala Setu Verified Organizer Portal',
        isVerified: true
      },
      performerRequirements: enablePerformerCall
        ? [
            {
              id: `perf_req_${Date.now()}`,
              roleName: perfRoleName,
              discipline: perfDiscipline,
              countNeeded: Number(perfCount),
              countFilled: 0,
              compensation: perfCompensation,
              applicationDeadline: newDeadline,
              requirements: ['Experience with traditional repertoire', 'Punctual for rehearsals'],
              auditionInstructions: 'Upload portfolio or video link through Kala Setu.',
              status: 'open'
            }
          ]
        : undefined,
      volunteerRequirements: enableVolunteerCall
        ? [
            {
              id: `vol_req_${Date.now()}`,
              roleName: volRoleName,
              countNeeded: Number(volCount),
              countFilled: 0,
              perks: ['Free event access', 'Volunteer certificate', 'Traditional Nepali snacks'],
              hoursPerDay: volHours,
              requirements: ['Enthusiastic and respectful communication'],
              status: 'open'
            }
          ]
        : undefined,
      organizer: {
        id: user.id || 'org_user_current',
        name: user.name || 'Kathmandu Living Heritage Trust',
        organizationType: 'Cultural Trust',
        isVerified: true,
        badgeType: 'Verified Organizer',
        avatar: user.avatar,
        bio: 'Dedicated to revitalizing local Nepali performing arts, workshops, and youth participation.',
        establishedYear: 2018,
        location: `${newDistrict}, ${newProvince}`,
        contactEmail: user.email,
        contactPhone: user.phone
      },
      isFeatured: false,
      isTrending: true,
      isVerifiedEvent: true,
      tags: [newCategory, newDistrict, 'Nepal Culture']
    });

    // Reset Form
    setNewTitle('');
    setNewTagline('');
    setNewAbout('');
    setNewVenue('');
    setActiveTab('events');
  };

  const handleStartEditEvent = (act: CulturalActivity) => {
    setEditingEventId(act.id);
    setEditTitle(act.title);
    setEditVenue(act.venue);
    setEditCapacity(act.capacityTotal);
    setEditPriceAmount(act.priceAmountNPR);
  };

  const handleSaveEditEvent = (eventId: string) => {
    updateActivity(eventId, {
      title: editTitle,
      venue: editVenue,
      capacityTotal: Number(editCapacity),
      priceAmountNPR: Number(editPriceAmount),
      priceType: Number(editPriceAmount) > 0 ? 'paid' : 'free'
    });
    setEditingEventId(null);
  };

  const handleToggleEventStatus = (act: CulturalActivity) => {
    const nextStatus: 'upcoming' | 'active' | 'completed' =
      act.status === 'upcoming' ? 'active' : act.status === 'active' ? 'completed' : 'upcoming';
    updateActivity(act.id, { status: nextStatus });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Organizer Banner */}
        <div className="bg-[#2D3436] text-white rounded-3xl p-6 sm:p-8 border border-stone-700 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#D35400]/20 border border-[#D35400]/50 text-[#D35400] flex items-center justify-center text-3xl font-serif font-extrabold shrink-0">
              कला
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-serif font-extrabold text-2xl sm:text-3xl text-stone-100">
                  Organizer Dashboard (आयोजक ड्यासबोर्ड)
                </h1>
                <span className="px-2.5 py-0.5 bg-[#D35400]/20 text-[#D35400] border border-[#D35400]/40 rounded-full text-xs font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D35400]" />
                  <span>Verified Organization</span>
                </span>
              </div>
              <p className="text-xs text-stone-300 mt-1">
                Publish cultural workshops, recruit traditional artists, coordinate volunteers, and track participant registrations.
              </p>
            </div>
          </div>

          <button
            id="org-create-event-top-btn"
            onClick={() => setActiveTab('create')}
            className="px-5 py-2.5 bg-[#D35400] hover:bg-[#B94600] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md flex items-center justify-center gap-2 self-start md:self-auto cursor-pointer transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Publish New Event</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          {[
            { id: 'overview', label: 'Overview & Analytics', icon: BarChart3 },
            { id: 'create', label: 'Publish New Event', icon: PlusCircle },
            { id: 'events', label: `Manage Events (${activities.length})`, icon: Calendar },
            { id: 'performers', label: `Performer Auditions (${performerApplications.length})`, icon: Music },
            { id: 'volunteers', label: `Volunteers (${volunteerApplications.length})`, icon: Users }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`org-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id as any)}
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

        {/* TAB 1: OVERVIEW & ANALYTICS */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-[#E6E0D8] shadow-2xs space-y-2">
                <span className="text-[#636E72] text-[11px] font-bold uppercase tracking-wider">Active Cultural Events</span>
                <p className="font-serif font-extrabold text-3xl text-[#2D3436]">{activities.length}</p>
                <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Published across 7 Provinces
                </span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E6E0D8] shadow-2xs space-y-2">
                <span className="text-[#636E72] text-[11px] font-bold uppercase tracking-wider">Ticket Registrations</span>
                <p className="font-serif font-extrabold text-3xl text-[#2D3436]">{totalRegistrations + 38}</p>
                <span className="text-[11px] text-[#636E72] font-medium">Participants confirmed</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E6E0D8] shadow-2xs space-y-2">
                <span className="text-[#636E72] text-[11px] font-bold uppercase tracking-wider">Performer Inquiries</span>
                <p className="font-serif font-extrabold text-3xl text-[#D35400]">{totalPerformerApps}</p>
                <span className="text-[11px] text-[#D35400] font-semibold">Casting auditions submitted</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E6E0D8] shadow-2xs space-y-2">
                <span className="text-[#636E72] text-[11px] font-bold uppercase tracking-wider">Volunteer Stewards</span>
                <p className="font-serif font-extrabold text-3xl text-teal-800">{totalVolunteerApps + 2}</p>
                <span className="text-[11px] text-teal-700 font-semibold">Community stewards active</span>
              </div>
            </div>

            {/* Recent Registrations Table */}
            <div className="bg-white rounded-3xl p-6 border border-[#E6E0D8] shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-lg text-[#2D3436]">Recent Participant Registrations</h3>
                <span className="text-xs text-[#636E72]">Live sync with attendee QR passes</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAF7F2] text-[#636E72] uppercase border-y border-[#E6E0D8]">
                    <tr>
                      <th className="py-3 px-4">Pass Code</th>
                      <th className="py-3 px-4">Participant</th>
                      <th className="py-3 px-4">Event</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4">Registered Date</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E0D8]/60 text-stone-800">
                    {registrations.map(reg => (
                      <tr key={reg.id} className="hover:bg-[#FAF7F2]">
                        <td className="py-3 px-4 font-mono font-bold text-[#D35400]">{reg.ticketCode}</td>
                        <td className="py-3 px-4 font-semibold">{reg.userName} ({reg.userEmail})</td>
                        <td className="py-3 px-4 max-w-xs truncate">{reg.eventTitle}</td>
                        <td className="py-3 px-4 uppercase text-[10px] font-bold text-[#D35400]">{reg.participationType}</td>
                        <td className="py-3 px-4 text-[#636E72]">{reg.registeredAt}</td>
                        <td className="py-3 px-4">
                          <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[10px] uppercase">
                            {reg.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CREATE NEW CULTURAL EVENT */}
        {activeTab === 'create' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E0D8] shadow-2xs space-y-6 animate-in fade-in duration-200">
            <div>
              <h2 className="font-serif font-bold text-2xl text-[#2D3436]">Publish New Cultural Event (नयाँ कार्यक्रम थप्नुहोस्)</h2>
              <p className="text-xs text-[#636E72] mt-1">
                Provide accurate details to ensure cultural authenticity and smooth registration for attendees.
              </p>
            </div>

            <form onSubmit={handleCreateEventSubmit} className="space-y-6 text-xs">
              {/* Basic Details */}
              <div className="space-y-4">
                <h3 className="font-serif font-bold text-base text-[#2D3436] border-b border-[#E6E0D8] pb-2">
                  1. Event Basics & Category
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">Event Title</label>
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={e => setNewTitle(e.target.value)}
                      placeholder="e.g. Traditional Sarangi Masterclass & Raga Jam"
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800 focus:outline-none focus:border-[#D35400]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">Tagline / Short Hook</label>
                    <input
                      type="text"
                      value={newTagline}
                      onChange={e => setNewTagline(e.target.value)}
                      placeholder="e.g. Learn traditional bowing techniques from Gandharva masters"
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800 focus:outline-none focus:border-[#D35400]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">Cultural Category</label>
                    <select
                      value={newCategory}
                      onChange={e => setNewCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800 font-medium"
                    >
                      {ACTIVITY_CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">Skill Level</label>
                    <select
                      value={newSkillLevel}
                      onChange={e => setNewSkillLevel(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800 font-medium"
                    >
                      <option value="all-levels">All Levels Welcome</option>
                      <option value="beginner">Beginner Friendly</option>
                      <option value="intermediate">Intermediate Practitioners</option>
                      <option value="advanced">Advanced Artists / Masters</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">Cover Image URL</label>
                    <input
                      type="text"
                      value={newCoverImage}
                      onChange={e => setNewCoverImage(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#2D3436] mb-1">About the Event & Repertoire</label>
                  <textarea
                    rows={3}
                    value={newAbout}
                    onChange={e => setNewAbout(e.target.value)}
                    placeholder="Describe what attendees will experience, learn, or witness..."
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800 focus:outline-none focus:border-[#D35400]"
                  />
                </div>
              </div>

              {/* Location & Schedule */}
              <div className="space-y-4">
                <h3 className="font-serif font-bold text-base text-[#2D3436] border-b border-[#E6E0D8] pb-2">
                  2. Venue, Region & Schedule
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">Venue Name / Courtyard</label>
                    <input
                      type="text"
                      required
                      value={newVenue}
                      onChange={e => setNewVenue(e.target.value)}
                      placeholder="e.g. Mul Chowk, Patan Durbar"
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">District</label>
                    <select
                      value={newDistrict}
                      onChange={e => setNewDistrict(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                    >
                      {POPULAR_DISTRICTS.map(d => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">Province</label>
                    <select
                      value={newProvince}
                      onChange={e => setNewProvince(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                    >
                      {PROVINCES_OF_NEPAL.map(p => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">Start Date</label>
                    <input
                      type="date"
                      value={newStartDate}
                      onChange={e => setNewStartDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">End Date</label>
                    <input
                      type="date"
                      value={newEndDate}
                      onChange={e => setNewEndDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">Start Time</label>
                    <input
                      type="text"
                      value={newStartTime}
                      onChange={e => setNewStartTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">End Time</label>
                    <input
                      type="text"
                      value={newEndTime}
                      onChange={e => setNewEndTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                    />
                  </div>
                </div>
              </div>

              {/* Ticketing & Capacity */}
              <div className="space-y-4">
                <h3 className="font-serif font-bold text-base text-[#2D3436] border-b border-[#E6E0D8] pb-2">
                  3. Pricing & Participant Capacity
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">Pricing Model</label>
                    <select
                      value={newPriceType}
                      onChange={e => setNewPriceType(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                    >
                      <option value="free">Free Community Access</option>
                      <option value="paid">Paid Registration Pass</option>
                    </select>
                  </div>

                  {newPriceType === 'paid' && (
                    <div>
                      <label className="block font-bold text-[#2D3436] mb-1">Price (NPR)</label>
                      <input
                        type="number"
                        value={newPriceAmount}
                        onChange={e => setNewPriceAmount(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block font-bold text-[#2D3436] mb-1">Max Capacity (Seats)</label>
                    <input
                      type="number"
                      value={newCapacity}
                      onChange={e => setNewCapacity(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                    />
                  </div>
                </div>
              </div>

              {/* Performer & Volunteer Open Call Toggles */}
              <div className="space-y-4 pt-2">
                <h3 className="font-serif font-bold text-base text-[#2D3436] border-b border-[#E6E0D8] pb-2">
                  4. Open Participation Calls
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Performer Open Call Card */}
                  <div className="p-4 rounded-2xl border border-[#E6E0D8] bg-[#FAF7F2] space-y-3">
                    <label className="flex items-center gap-2 font-bold text-sm text-[#2D3436] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={enablePerformerCall}
                        onChange={e => setEnablePerformerCall(e.target.checked)}
                        className="w-4 h-4 text-[#D35400] rounded"
                      />
                      <span>Enable Performer Casting Call</span>
                    </label>

                    {enablePerformerCall && (
                      <div className="space-y-2 pt-2 border-t border-[#E6E0D8]">
                        <div>
                          <label className="block font-semibold text-[#636E72] mb-1">Role / Discipline Needed</label>
                          <input
                            type="text"
                            value={perfRoleName}
                            onChange={e => setPerfRoleName(e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#E6E0D8] rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-[#636E72] mb-1">Honorarium / Compensation</label>
                          <input
                            type="text"
                            value={perfCompensation}
                            onChange={e => setPerfCompensation(e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#E6E0D8] rounded-lg"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Volunteer Call Card */}
                  <div className="p-4 rounded-2xl border border-[#E6E0D8] bg-[#FAF7F2] space-y-3">
                    <label className="flex items-center gap-2 font-bold text-sm text-[#2D3436] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={enableVolunteerCall}
                        onChange={e => setEnableVolunteerCall(e.target.checked)}
                        className="w-4 h-4 text-[#D35400] rounded"
                      />
                      <span>Enable Volunteer Stewardship Call</span>
                    </label>

                    {enableVolunteerCall && (
                      <div className="space-y-2 pt-2 border-t border-[#E6E0D8]">
                        <div>
                          <label className="block font-semibold text-[#636E72] mb-1">Volunteer Role Name</label>
                          <input
                            type="text"
                            value={volRoleName}
                            onChange={e => setVolRoleName(e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#E6E0D8] rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-[#636E72] mb-1">Expected Hours / Commitment</label>
                          <input
                            type="text"
                            value={volHours}
                            onChange={e => setVolHours(e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#E6E0D8] rounded-lg"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 bg-[#D35400] hover:bg-[#B94600] text-white font-bold uppercase tracking-wider rounded-xl text-xs shadow-md cursor-pointer transition-all"
                >
                  Publish Event Live (प्रकाशित गर्नुहोस्)
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 3: MANAGE EVENTS */}
        {activeTab === 'events' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Search and Filters */}
            <div className="bg-white p-4 rounded-2xl border border-[#E6E0D8] shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#636E72]" />
                <input
                  type="text"
                  value={eventSearchQuery}
                  onChange={e => setEventSearchQuery(e.target.value)}
                  placeholder="Search events by title or venue..."
                  className="w-full pl-9 pr-4 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-xs focus:outline-none focus:border-[#D35400]"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <select
                  value={eventCategoryFilter}
                  onChange={e => setEventCategoryFilter(e.target.value)}
                  className="px-3 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-xs text-stone-800"
                >
                  <option value="all">All Categories</option>
                  {ACTIVITY_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => setActiveTab('create')}
                  className="px-4 py-2 bg-[#D35400] text-white text-xs font-bold rounded-xl whitespace-nowrap cursor-pointer hover:bg-[#B94600]"
                >
                  + Add Event
                </button>
              </div>
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map(act => (
                <div
                  key={act.id}
                  className="bg-white rounded-2xl p-5 border border-[#E6E0D8] shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                        {act.category}
                      </span>
                      <button
                        onClick={() => handleToggleEventStatus(act)}
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full cursor-pointer transition-colors ${
                          act.status === 'upcoming'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : act.status === 'in-progress'
                            ? 'bg-amber-100 text-amber-800 border border-amber-200'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                        title="Click to toggle status"
                      >
                        {act.status.toUpperCase()} ⟳
                      </button>
                    </div>

                    <h3 className="font-serif font-bold text-base text-[#2D3436] line-clamp-2">{act.title}</h3>
                    <p className="text-xs text-[#636E72] mt-1">
                      📍 {act.venue}, {act.district} • 📅 {act.startDate}
                    </p>

                    {editingEventId === act.id ? (
                      <div className="mt-3 p-3 bg-[#FAF7F2] rounded-xl border border-[#E6E0D8] space-y-2 text-xs">
                        <div>
                          <label className="block font-bold text-[10px] text-[#636E72]">Title</label>
                          <input
                            type="text"
                            value={editTitle}
                            onChange={e => setEditTitle(e.target.value)}
                            className="w-full px-2 py-1 bg-white border border-[#E6E0D8] rounded"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-[10px] text-[#636E72]">Venue</label>
                          <input
                            type="text"
                            value={editVenue}
                            onChange={e => setEditVenue(e.target.value)}
                            className="w-full px-2 py-1 bg-white border border-[#E6E0D8] rounded"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block font-bold text-[10px] text-[#636E72]">Capacity</label>
                            <input
                              type="number"
                              value={editCapacity}
                              onChange={e => setEditCapacity(Number(e.target.value))}
                              className="w-full px-2 py-1 bg-white border border-[#E6E0D8] rounded"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-[10px] text-[#636E72]">Price (NPR)</label>
                            <input
                              type="number"
                              value={editPriceAmount}
                              onChange={e => setEditPriceAmount(Number(e.target.value))}
                              className="w-full px-2 py-1 bg-white border border-[#E6E0D8] rounded"
                            />
                          </div>
                        </div>
                        <div className="flex justify-end gap-2 pt-1">
                          <button
                            onClick={() => setEditingEventId(null)}
                            className="px-2.5 py-1 text-stone-600 font-semibold"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleSaveEditEvent(act.id)}
                            className="px-3 py-1 bg-[#D35400] text-white font-bold rounded"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4 p-3 bg-[#FAF7F2] rounded-xl border border-[#E6E0D8] grid grid-cols-3 gap-2 text-center text-xs">
                        <div>
                          <span className="text-[10px] text-[#636E72] block uppercase font-bold">Registered</span>
                          <span className="font-serif font-bold text-[#2D3436]">{act.registeredCount}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#636E72] block uppercase font-bold">Capacity</span>
                          <span className="font-serif font-bold text-[#2D3436]">{act.capacityTotal}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#636E72] block uppercase font-bold">Price</span>
                          <span className="font-serif font-bold text-[#2D3436]">
                            {act.priceType === 'free' ? 'Free' : `NPR ${act.priceAmountNPR}`}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E6E0D8]/60 flex items-center justify-between">
                    <button
                      onClick={() => {
                        setSelectedEventId(act.id);
                        setCurrentView('event-detail');
                      }}
                      className="text-xs font-bold text-[#D35400] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Public Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleStartEditEvent(act)}
                        className="p-1.5 hover:bg-[#FAF7F2] text-stone-600 rounded-lg transition-colors cursor-pointer"
                        title="Edit event details"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteActivity(act.id)}
                        className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors cursor-pointer"
                        title="Delete event"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PERFORMER AUDITIONS */}
        {activeTab === 'performers' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif font-bold text-xl text-[#2D3436]">
                  Performer Casting Calls & Auditions
                </h2>
                <p className="text-xs text-[#636E72]">
                  Review traditional artists who applied to perform at your events.
                </p>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-1 text-xs">
                {['all', 'submitted', 'shortlisted', 'accepted', 'declined'].map(st => (
                  <button
                    key={st}
                    onClick={() => setPerformerStatusFilter(st)}
                    className={`px-3 py-1 rounded-lg font-bold capitalize transition-colors ${
                      performerStatusFilter === st
                        ? 'bg-[#D35400] text-white'
                        : 'bg-white text-stone-700 border border-[#E6E0D8]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {performerApplications.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#E6E0D8]">
                <Music className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                <p className="text-xs text-[#636E72] font-medium">No performer applications yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {performerApplications
                  .filter(app => performerStatusFilter === 'all' || app.status === performerStatusFilter)
                  .map(app => (
                    <div
                      key={app.id}
                      className="bg-white rounded-2xl p-5 border border-[#E6E0D8] shadow-2xs space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E6E0D8]/60">
                        <div className="flex items-center gap-3">
                          <img
                            src={app.applicantPhoto}
                            alt={app.applicantName}
                            className="w-10 h-10 rounded-full object-cover border border-[#E6E0D8]"
                          />
                          <div>
                            <h3 className="font-serif font-bold text-base text-[#2D3436]">{app.applicantName}</h3>
                            <p className="text-xs text-[#D35400] font-semibold">
                              {app.discipline} • {app.experienceYears} Years Practice
                            </p>
                          </div>
                        </div>

                        <span
                          className={`text-xs px-3 py-1 rounded-full font-bold uppercase self-start sm:self-auto ${
                            app.status === 'shortlisted'
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : app.status === 'accepted'
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                              : app.status === 'declined'
                              ? 'bg-rose-100 text-rose-900 border border-rose-300'
                              : 'bg-stone-100 text-stone-800 border border-stone-300'
                          }`}
                        >
                          Status: {app.status.replace('_', ' ')}
                        </span>
                      </div>

                      <div className="text-xs space-y-2 text-stone-700">
                        <p>
                          <strong>Applied Role:</strong> {app.roleName} in <em>"{app.eventTitle}"</em>
                        </p>
                        <p className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E6E0D8] italic leading-relaxed text-[#636E72]">
                          "{app.coverLetter}"
                        </p>
                        {app.sampleVideoUrl && (
                          <p>
                            <strong>Portfolio Link:</strong>{' '}
                            <a
                              href={app.sampleVideoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#D35400] font-bold underline"
                            >
                              {app.sampleVideoUrl}
                            </a>
                          </p>
                        )}
                      </div>

                      {/* Action Controls for Organizer */}
                      <div className="pt-3 border-t border-[#E6E0D8]/60 flex items-center justify-between gap-3">
                        <span className="text-[11px] text-[#636E72]">Applied on {app.appliedAt}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updatePerformerApplicationStatus(app.id, 'shortlisted')}
                            className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all"
                          >
                            Shortlist
                          </button>
                          <button
                            onClick={() => updatePerformerApplicationStatus(app.id, 'accepted')}
                            className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold cursor-pointer transition-all"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => updatePerformerApplicationStatus(app.id, 'declined')}
                            className="px-3.5 py-1.5 bg-stone-200 hover:bg-stone-300 text-stone-700 rounded-xl text-xs font-semibold cursor-pointer transition-all"
                          >
                            Decline
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: VOLUNTEERS */}
        {activeTab === 'volunteers' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif font-bold text-xl text-[#2D3436]">
                  Community Volunteer Applications
                </h2>
                <p className="text-xs text-[#636E72]">
                  Manage cultural enthusiasts who signed up to assist during events.
                </p>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-1 text-xs">
                {['all', 'submitted', 'accepted', 'contacted'].map(st => (
                  <button
                    key={st}
                    onClick={() => setVolunteerStatusFilter(st)}
                    className={`px-3 py-1 rounded-lg font-bold capitalize transition-colors ${
                      volunteerStatusFilter === st
                        ? 'bg-[#D35400] text-white'
                        : 'bg-white text-stone-700 border border-[#E6E0D8]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {volunteerApplications.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#E6E0D8]">
                <Users className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                <p className="text-xs text-[#636E72] font-medium">No new volunteer applications recorded.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {volunteerApplications
                  .filter(vol => volunteerStatusFilter === 'all' || (vol.status || 'submitted') === volunteerStatusFilter)
                  .map(vol => (
                    <div key={vol.id} className="bg-white rounded-2xl p-5 border border-[#E6E0D8] text-xs space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-sm text-[#2D3436]">{vol.applicantName}</h4>
                          <p className="text-[#636E72]">{vol.applicantEmail} • {vol.applicantPhone}</p>
                          <p className="text-[#D35400] font-semibold mt-0.5">Applied for: {vol.roleName}</p>
                        </div>
                        <span className="font-bold text-teal-800 bg-teal-100 px-2.5 py-1 rounded-full uppercase text-[10px]">
                          {vol.status || 'Submitted'}
                        </span>
                      </div>
                      <p className="text-stone-700 italic bg-[#FAF7F2] p-3 rounded-xl border border-[#E6E0D8]">
                        "{vol.motivation}"
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-[#E6E0D8]/60">
                        <span className="text-[11px] text-[#636E72]">Availability: {vol.availability}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateVolunteerApplicationStatus(vol.id, 'contacted')}
                            className="px-3 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-bold text-[11px] cursor-pointer"
                          >
                            Mark Contacted
                          </button>
                          <button
                            onClick={() => updateVolunteerApplicationStatus(vol.id, 'accepted')}
                            className="px-3 py-1 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg font-bold text-[11px] cursor-pointer"
                          >
                            Accept Steward
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
