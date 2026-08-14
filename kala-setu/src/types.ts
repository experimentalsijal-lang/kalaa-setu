export type ActivityCategory =
  | 'Traditional Dance'
  | 'Traditional Music'
  | 'Musical Instruments'
  | 'Folk Theatre'
  | 'Performing Arts'
  | 'Cultural Festival'
  | 'Workshop'
  | 'Exhibition'
  | 'Storytelling'
  | 'Traditional Games'
  | 'Cultural Food'
  | 'Other Cultural Activities';

export type ParticipationType = 'attend' | 'learn' | 'perform' | 'volunteer';

export type SkillLevel = 'all' | 'beginner' | 'intermediate' | 'advanced';

export type PriceType = 'free' | 'paid';

export type UserRole = 'general' | 'performer' | 'organizer';

export type VerificationBadge =
  | 'Verified Organizer'
  | 'Verified Cultural Practitioner'
  | 'Verified Event'
  | 'Community Organization';

export interface CulturalContext {
  traditionName: string;
  communityOrRegion: string;
  significanceSummary: string;
  historicalOrigin: string;
  culturalEtiquette?: string[];
  verifiedSource: string;
  isVerified: boolean;
}

export interface PerformerRequirement {
  id: string;
  roleName: string;
  discipline: string;
  countNeeded: number;
  countFilled: number;
  compensation: string; // e.g., "Honorarium: NPR 5,000 - 8,000 + Certificate" or "Voluntary with Staging Kit"
  applicationDeadline: string;
  requirements: string[];
  auditionInstructions: string;
  status: 'open' | 'reviewing' | 'filled';
}

export interface VolunteerRequirement {
  id: string;
  roleName: string;
  countNeeded: number;
  countFilled: number;
  perks: string[];
  hoursPerDay: string;
  requirements: string[];
  status: 'open' | 'filled';
}

export interface OrganizerProfile {
  id: string;
  name: string;
  organizationType: 'Cultural Trust' | 'Guthi / Community' | 'School / Academy' | 'NGO' | 'Independent Artist';
  isVerified: boolean;
  badgeType: VerificationBadge;
  avatar: string;
  coverImage?: string;
  bio: string;
  establishedYear?: number;
  location: string;
  contactEmail: string;
  contactPhone: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    website?: string;
  };
}

export interface CulturalActivity {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  category: ActivityCategory;
  participationTypes: ParticipationType[];
  coverImage: string;
  galleryImages: string[];
  
  // Location
  venue: string;
  address: string;
  municipality: string;
  district: string;
  province: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  isOnline: boolean;

  // Date & Time
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  startTime: string; // e.g. "10:00 AM"
  endTime: string; // e.g. "4:00 PM"
  isToday?: boolean;
  isThisWeek?: boolean;
  registrationDeadline: string;

  // Pricing & Capacity
  priceType: PriceType;
  priceAmountNPR: number;
  priceNote?: string;
  capacityTotal: number;
  registeredCount: number;
  skillLevel: SkillLevel;
  audienceType: string; // "Families, Youth, Cultural Enthusiasts"

  // Context & Content
  about: string;
  highlights: string[];
  culturalContext: CulturalContext;
  
  // Participation Specs
  performerRequirements?: PerformerRequirement[];
  volunteerRequirements?: VolunteerRequirement[];
  
  // Organizer
  organizer: OrganizerProfile;
  
  // Metadata
  isFeatured?: boolean;
  isTrending?: boolean;
  isVerifiedEvent: boolean;
  status: 'active' | 'upcoming' | 'completed' | 'cancelled';
  createdAt: string;
  tags: string[];
  likesCount?: number;
}

export interface CultureHeritageEntry {
  id: string;
  nameEnglish: string;
  nameNepali: string;
  category: ActivityCategory;
  region: string;
  community: string;
  image: string;
  summary: string;
  detailedContext: string;
  instrumentsOrElements: string[];
  keyFestivals: string[];
  culturalSignificance: string;
  etiquette: string[];
  isVerified: boolean;
  sourceAuthority: string;
  relatedActivityIds: string[];
}

export interface EventRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventVenue: string;
  eventImage: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  participationType: ParticipationType;
  selectedRole?: string; // for performer or volunteer
  ticketCount: number;
  totalPaidNPR: number;
  ticketCode: string;
  status: 'confirmed' | 'pending_review' | 'approved' | 'declined';
  registeredAt: string;
  qrPayload: string;
  notes?: string;
}

export interface PerformerApplication {
  id: string;
  eventId: string;
  eventTitle: string;
  requirementId: string;
  roleName: string;
  applicantId: string;
  applicantName: string;
  applicantPhoto: string;
  discipline: string;
  experienceYears: number;
  portfolioLink?: string;
  sampleVideoUrl?: string;
  coverLetter: string;
  appliedAt: string;
  status: 'submitted' | 'under_review' | 'shortlisted' | 'accepted' | 'declined';
  organizerNotes?: string;
}

export interface VolunteerApplication {
  id: string;
  eventId: string;
  eventTitle: string;
  requirementId: string;
  roleName: string;
  applicantId: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  availability: string;
  motivation: string;
  appliedAt: string;
  status: 'submitted' | 'accepted' | 'declined';
}

export interface UserPerformerProfile {
  discipline: string;
  skills: string[];
  experienceLevel: 'Emerging (1-3 yrs)' | 'Practitioner (3-7 yrs)' | 'Senior Guru / Master (8+ yrs)';
  bio: string;
  performanceHistory: {
    year: string;
    event: string;
    role: string;
    location: string;
  }[];
  mediaPortfolio: {
    type: 'photo' | 'video' | 'audio';
    url: string;
    title: string;
  }[];
  availabilityStatus: 'Available for Bookings' | 'Selective Opportunities' | 'On Tour';
  location: string;
  isVerifiedPractitioner: boolean;
  publicContact: boolean;
}

export interface AppUserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  currentRole: UserRole;
  locationPref: string;
  interests: ActivityCategory[];
  savedEventIds: string[];
  performerProfile?: UserPerformerProfile;
  privacy: {
    showEmailPublicly: boolean;
    showPhonePublicly: boolean;
    allowDirectInquiries: boolean;
  };
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'registration' | 'reminder' | 'application' | 'recommendation' | 'organizer_update';
  timestamp: string;
  isRead: boolean;
  linkAction?: {
    view: string;
    id?: string;
  };
}
