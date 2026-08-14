import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ActivityCategory,
  CulturalActivity,
  CultureHeritageEntry,
  AppUserProfile,
  AppNotification,
  EventRegistration,
  PerformerApplication,
  VolunteerApplication,
  ParticipationType,
  SkillLevel,
  UserRole
} from '../types';
import {
  INITIAL_ACTIVITIES,
  INITIAL_USER,
  INITIAL_NOTIFICATIONS,
  INITIAL_REGISTRATIONS,
  INITIAL_PERFORMER_APPLICATIONS,
  CULTURAL_HERITAGE_ENTRIES
} from '../data/mockData';

export type ActiveView =
  | 'discover'
  | 'explore'
  | 'participate'
  | 'culture'
  | 'map'
  | 'saved'
  | 'profile'
  | 'organizer'
  | 'event-detail'
  | 'heritage-detail'
  | 'login'
  | 'auth';

export interface FilterState {
  searchQuery: string;
  category: ActivityCategory | 'All';
  participationType: ParticipationType | 'all';
  province: string | 'All';
  district: string | 'All';
  dateFilter: 'all' | 'today' | 'this_week' | 'this_month';
  priceFilter: 'all' | 'free' | 'paid';
  skillLevel: SkillLevel | 'all';
  sortBy: 'trending' | 'date_asc' | 'popular' | 'newest';
}

interface AppContextType {
  // Navigation & View
  currentView: ActiveView;
  setCurrentView: (view: ActiveView) => void;
  selectedEventId: string | null;
  setSelectedEventId: (id: string | null) => void;
  selectedHeritageId: string | null;
  setSelectedHeritageId: (id: string | null) => void;
  participateActiveTab: ParticipationType;
  setParticipateActiveTab: (tab: ParticipationType) => void;
  activeProfileTab: 'passes' | 'saved' | 'performer_portfolio' | 'settings';
  setActiveProfileTab: (tab: 'passes' | 'saved' | 'performer_portfolio' | 'settings') => void;

  // Auth & Session
  isAuthenticated: boolean;
  login: (profile: AppUserProfile) => void;
  logout: () => void;
  signUp: (data: Partial<AppUserProfile> & { password?: string }) => void;

  // Data
  activities: CulturalActivity[];
  heritageEntries: CultureHeritageEntry[];
  user: AppUserProfile;
  setUser: React.Dispatch<React.SetStateAction<AppUserProfile>>;
  savedEventIds: string[];
  notifications: AppNotification[];
  registrations: EventRegistration[];
  performerApplications: PerformerApplication[];
  volunteerApplications: VolunteerApplication[];

  // User & Roles
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  updateUserProfile: (updated: Partial<AppUserProfile>) => void;
  toggleSaveEvent: (eventId: string) => void;
  isEventSaved: (eventId: string) => boolean;

  // Actions
  registerForEvent: (data: Omit<EventRegistration, 'id' | 'ticketCode' | 'registeredAt' | 'qrPayload' | 'status'>) => EventRegistration;
  applyForPerformerRole: (data: Omit<PerformerApplication, 'id' | 'appliedAt' | 'status'>) => void;
  applyForVolunteerRole: (data: Omit<VolunteerApplication, 'id' | 'appliedAt' | 'status'>) => void;
  addActivity: (activity: Omit<CulturalActivity, 'id' | 'createdAt' | 'status'>) => void;
  updateActivity: (id: string, updated: Partial<CulturalActivity>) => void;
  deleteActivity: (id: string) => void;
  updatePerformerApplicationStatus: (appId: string, status: PerformerApplication['status'], organizerNotes?: string) => void;
  updateVolunteerApplicationStatus: (volId: string, status: VolunteerApplication['status']) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  addNotification: (title: string, message: string, type: AppNotification['type'], linkAction?: AppNotification['linkAction']) => void;

  // Filtering
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  filteredActivities: CulturalActivity[];

  // Modals & UI States
  activeModal: 'register' | 'apply_performer' | 'apply_volunteer' | 'ticket_pass' | 'verification_info' | 'share' | 'report' | null;
  setActiveModal: (modal: 'register' | 'apply_performer' | 'apply_volunteer' | 'ticket_pass' | 'verification_info' | 'share' | 'report' | null) => void;
  modalTargetData: any;
  setModalTargetData: (data: any) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  category: 'All',
  participationType: 'all',
  province: 'All',
  district: 'All',
  dateFilter: 'all',
  priceFilter: 'all',
  skillLevel: 'all',
  sortBy: 'trending'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Local storage initialization
  const [currentView, setCurrentView] = useState<ActiveView>('discover');
  const [selectedEventId, setSelectedEventId] = useState<string | null>('ev_01');
  const [selectedHeritageId, setSelectedHeritageId] = useState<string | null>('ch_01');
  const [participateActiveTab, setParticipateActiveTab] = useState<ParticipationType>('attend');

  const [activities, setActivities] = useState<CulturalActivity[]>(() => {
    const saved = localStorage.getItem('sanskriti_activities');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
  });

  const [heritageEntries] = useState<CultureHeritageEntry[]>(CULTURAL_HERITAGE_ENTRIES);

  const [user, setUser] = useState<AppUserProfile>(() => {
    try {
      const saved = localStorage.getItem('sanskriti_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...INITIAL_USER,
          ...parsed,
          savedEventIds: Array.isArray(parsed?.savedEventIds) ? parsed.savedEventIds : INITIAL_USER.savedEventIds
        };
      }
    } catch {
      // Fallback if corrupted JSON
    }
    return INITIAL_USER;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('sanskriti_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [registrations, setRegistrations] = useState<EventRegistration[]>(() => {
    const saved = localStorage.getItem('sanskriti_registrations');
    return saved ? JSON.parse(saved) : INITIAL_REGISTRATIONS;
  });

  const [performerApplications, setPerformerApplications] = useState<PerformerApplication[]>(() => {
    const saved = localStorage.getItem('sanskriti_performer_apps');
    return saved ? JSON.parse(saved) : INITIAL_PERFORMER_APPLICATIONS;
  });

  const [volunteerApplications, setVolunteerApplications] = useState<VolunteerApplication[]>(() => {
    const saved = localStorage.getItem('sanskriti_volunteer_apps');
    return saved ? JSON.parse(saved) : [];
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem('sanskriti_auth');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [activeProfileTab, setActiveProfileTab] = useState<'passes' | 'saved' | 'performer_portfolio' | 'settings'>('passes');

  const [activeRole, setActiveRole] = useState<UserRole>(user.currentRole || 'general');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  // Modals & Toasts
  const [activeModal, setActiveModal] = useState<AppContextType['activeModal']>(null);
  const [modalTargetData, setModalTargetData] = useState<any>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('sanskriti_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('sanskriti_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('sanskriti_auth', JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('sanskriti_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('sanskriti_registrations', JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem('sanskriti_performer_apps', JSON.stringify(performerApplications));
  }, [performerApplications]);

  useEffect(() => {
    localStorage.setItem('sanskriti_volunteer_apps', JSON.stringify(volunteerApplications));
  }, [volunteerApplications]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const login = (profile: AppUserProfile) => {
    setUser(profile);
    setIsAuthenticated(true);
    setActiveRole(profile.currentRole || 'general');
    showToast(`Welcome back, ${profile.name}!`);
    if (profile.currentRole === 'organizer') {
      setCurrentView('organizer');
    } else {
      setCurrentView('discover');
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    showToast('Logged out of Kala Setu session');
    setCurrentView('discover');
  };

  const signUp = (data: Partial<AppUserProfile> & { password?: string }) => {
    const newUserProfile: AppUserProfile = {
      id: `user_${Date.now()}`,
      name: data.name || 'New Cultural Practitioner',
      email: data.email || 'user@kalasetu.np',
      phone: data.phone || '+977 9800000000',
      avatar: data.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
      currentRole: data.currentRole || 'general',
      locationPref: data.locationPref || 'Kathmandu Valley',
      interests: data.interests || ['Traditional Music', 'Traditional Dance'],
      savedEventIds: [],
      performerProfile: data.currentRole === 'performer' ? {
        discipline: data.performerProfile?.discipline || 'Traditional Folk Musician',
        skills: ['Traditional Nepali Arts'],
        experienceLevel: 'Emerging (1-3 yrs)',
        bio: data.performerProfile?.bio || 'Cultural practitioner registered on Kala Setu.',
        performanceHistory: [],
        mediaPortfolio: [],
        availabilityStatus: 'Available for Bookings',
        location: data.locationPref || 'Nepal',
        isVerifiedPractitioner: false,
        publicContact: true
      } : undefined,
      privacy: {
        showEmailPublicly: false,
        showPhonePublicly: false,
        allowDirectInquiries: true
      }
    };

    setUser(newUserProfile);
    setIsAuthenticated(true);
    setActiveRole(newUserProfile.currentRole);
    showToast(`Account created! Welcome to Kala Setu, ${newUserProfile.name}!`);
    if (newUserProfile.currentRole === 'organizer') {
      setCurrentView('organizer');
    } else {
      setCurrentView('profile');
    }
  };

  const updateUserProfile = (updated: Partial<AppUserProfile>) => {
    setUser(prev => ({ ...prev, ...updated }));
    if (updated.currentRole) {
      setActiveRole(updated.currentRole);
    }
    showToast('Cultural profile updated successfully');
  };

  const toggleSaveEvent = (eventId: string) => {
    setUser(prev => {
      const currentSaved = Array.isArray(prev?.savedEventIds) ? prev.savedEventIds : [];
      const isSaved = currentSaved.includes(eventId);
      const updatedSaved = isSaved
        ? currentSaved.filter(id => id !== eventId)
        : [...currentSaved, eventId];
      
      const eventTitle = activities.find(a => a.id === eventId)?.title || 'Event';
      if (!isSaved) {
        showToast(`Saved "${eventTitle}" to your collection`);
      } else {
        showToast(`Removed from saved collection`);
      }
      return { ...prev, savedEventIds: updatedSaved };
    });
  };

  const isEventSaved = (eventId: string) => {
    const currentSaved = Array.isArray(user?.savedEventIds) ? user.savedEventIds : [];
    return currentSaved.includes(eventId);
  };

  const addNotification = (title: string, message: string, type: AppNotification['type'], linkAction?: AppNotification['linkAction']) => {
    const newNotif: AppNotification = {
      id: `notif_${Date.now()}`,
      title,
      message,
      type,
      timestamp: 'Just now',
      isRead: false,
      linkAction
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const registerForEvent = (data: Omit<EventRegistration, 'id' | 'ticketCode' | 'registeredAt' | 'qrPayload' | 'status'>) => {
    const randomPassCode = `KS-NEPAL-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReg: EventRegistration = {
      ...data,
      id: `reg_${Date.now()}`,
      ticketCode: randomPassCode,
      registeredAt: new Date().toLocaleString(),
      qrPayload: `https://kalasetu.nepal/verify/${randomPassCode}`,
      status: 'confirmed'
    };

    setRegistrations(prev => [newReg, ...prev]);
    
    // Update event registered count
    setActivities(prev =>
      prev.map(act =>
        act.id === data.eventId
          ? { ...act, registeredCount: act.registeredCount + data.ticketCount }
          : act
      )
    );

    addNotification(
      'Registration Confirmed! 🎉',
      `You are confirmed for "${data.eventTitle}". Your pass #${randomPassCode} is available in your profile.`,
      'registration',
      { view: 'profile' }
    );

    showToast(`Registered successfully! Pass #${randomPassCode}`);
    return newReg;
  };

  const applyForPerformerRole = (data: Omit<PerformerApplication, 'id' | 'appliedAt' | 'status'>) => {
    const newApp: PerformerApplication = {
      ...data,
      id: `app_perf_${Date.now()}`,
      appliedAt: new Date().toLocaleString(),
      status: 'submitted'
    };

    setPerformerApplications(prev => [newApp, ...prev]);

    addNotification(
      'Performer Application Sent 🎻',
      `Your application for "${data.roleName}" in "${data.eventTitle}" was received and is under review.`,
      'application',
      { view: 'profile' }
    );

    showToast('Performer application submitted successfully!');
  };

  const applyForVolunteerRole = (data: Omit<VolunteerApplication, 'id' | 'appliedAt' | 'status'>) => {
    const newApp: VolunteerApplication = {
      ...data,
      id: `app_vol_${Date.now()}`,
      appliedAt: new Date().toLocaleString(),
      status: 'submitted'
    };

    setVolunteerApplications(prev => [newApp, ...prev]);

    addNotification(
      'Volunteer Application Sent 🤝',
      `Thank you for offering to support "${data.eventTitle}". The organizers will contact you shortly.`,
      'application',
      { view: 'profile' }
    );

    showToast('Volunteer application submitted!');
  };

  const addActivity = (activityData: Omit<CulturalActivity, 'id' | 'createdAt' | 'status'>) => {
    const newAct: CulturalActivity = {
      ...activityData,
      id: `ev_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'active',
      registeredCount: 0
    };

    setActivities(prev => [newAct, ...prev]);

    addNotification(
      'New Event Published 📢',
      `Your cultural event "${newAct.title}" has been published and is visible to participants across Nepal.`,
      'organizer_update',
      { view: 'event-detail', id: newAct.id }
    );

    showToast('Event published successfully!');
  };

  const updateActivity = (id: string, updated: Partial<CulturalActivity>) => {
    setActivities(prev =>
      prev.map(act => (act.id === id ? { ...act, ...updated } : act))
    );
    showToast('Event details updated successfully!');
  };

  const deleteActivity = (id: string) => {
    setActivities(prev => prev.filter(act => act.id !== id));
    showToast('Event removed from listings');
  };

  const updateVolunteerApplicationStatus = (volId: string, status: VolunteerApplication['status']) => {
    setVolunteerApplications(prev =>
      prev.map(vol => (vol.id === volId ? { ...vol, status } : vol))
    );
    showToast(`Volunteer application marked as ${status}`);
  };

  const updatePerformerApplicationStatus = (appId: string, status: PerformerApplication['status'], organizerNotes?: string) => {
    setPerformerApplications(prev =>
      prev.map(app =>
        app.id === appId
          ? { ...app, status, organizerNotes: organizerNotes || app.organizerNotes }
          : app
      )
    );
    showToast(`Application updated to: ${status.replace('_', ' ').toUpperCase()}`);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    showToast('All notifications marked as read');
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  // Filtered and sorted activities
  const filteredActivities = activities.filter(act => {
    // Search query
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      const matchText = (
        (act.title || '') +
        ' ' +
        (act.tagline || '') +
        ' ' +
        (act.about || '') +
        ' ' +
        (act.venue || '') +
        ' ' +
        (act.district || '') +
        ' ' +
        (act.organizer?.name || '') +
        ' ' +
        (act.culturalContext?.traditionName || '') +
        ' ' +
        (act.tags ? act.tags.join(' ') : '')
      ).toLowerCase();
      if (!matchText.includes(q)) return false;
    }

    // Category
    if (filters.category !== 'All' && act.category !== filters.category) {
      return false;
    }

    // Participation type
    if (
      filters.participationType !== 'all' &&
      (!act.participationTypes || !act.participationTypes.includes(filters.participationType))
    ) {
      return false;
    }

    // Province
    if (filters.province !== 'All' && act.province !== filters.province) {
      return false;
    }

    // District
    if (filters.district !== 'All' && act.district !== filters.district) {
      return false;
    }

    // Date
    if (filters.dateFilter === 'today' && !act.isToday) return false;
    if (filters.dateFilter === 'this_week' && !act.isThisWeek && !act.isToday) return false;

    // Price
    if (filters.priceFilter === 'free' && act.priceType !== 'free') return false;
    if (filters.priceFilter === 'paid' && act.priceType !== 'paid') return false;

    // Skill level
    if (filters.skillLevel !== 'all' && act.skillLevel !== 'all' && act.skillLevel !== filters.skillLevel) {
      return false;
    }

    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'trending') {
      return (b.likesCount || 0) - (a.likesCount || 0);
    }
    if (filters.sortBy === 'popular') {
      return b.registeredCount - a.registeredCount;
    }
    if (filters.sortBy === 'date_asc') {
      return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
    }
    if (filters.sortBy === 'newest') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    return 0;
  });

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        selectedEventId,
        setSelectedEventId,
        selectedHeritageId,
        setSelectedHeritageId,
        participateActiveTab,
        setParticipateActiveTab,
        activeProfileTab,
        setActiveProfileTab,
        isAuthenticated,
        login,
        logout,
        signUp,
        activities,
        heritageEntries,
        user,
        setUser,
        savedEventIds: user?.savedEventIds || [],
        notifications,
        registrations,
        performerApplications,
        volunteerApplications,
        activeRole,
        setActiveRole,
        updateUserProfile,
        toggleSaveEvent,
        isEventSaved,
        registerForEvent,
        applyForPerformerRole,
        applyForVolunteerRole,
        addActivity,
        updateActivity,
        deleteActivity,
        updatePerformerApplicationStatus,
        updateVolunteerApplicationStatus,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        addNotification,
        filters,
        setFilters,
        resetFilters,
        filteredActivities,
        activeModal,
        setActiveModal,
        modalTargetData,
        setModalTargetData,
        toastMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
