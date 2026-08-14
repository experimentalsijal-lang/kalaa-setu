import {
  ActivityCategory,
  CulturalActivity,
  CultureHeritageEntry,
  AppUserProfile,
  AppNotification,
  EventRegistration,
  PerformerApplication
} from '../types';

export const PROVINCES_OF_NEPAL = [
  'Bagmati Province',
  'Gandaki Province',
  'Madhesh Province',
  'Lumbini Province',
  'Koshi Province',
  'Karnali Province',
  'Sudurpashchim Province'
];

export const POPULAR_DISTRICTS = [
  'Kathmandu',
  'Lalitpur',
  'Bhaktapur',
  'Kaski (Pokhara)',
  'Dhanusha (Janakpur)',
  'Chitwan',
  'Ilam',
  'Mustang',
  'Solukhumbu',
  'Rupandehi (Lumbini)',
  'Kailali',
  'Jumla'
];

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  'Traditional Dance',
  'Traditional Music',
  'Musical Instruments',
  'Folk Theatre',
  'Performing Arts',
  'Cultural Festival',
  'Workshop',
  'Exhibition',
  'Storytelling',
  'Traditional Games',
  'Cultural Food',
  'Other Cultural Activities'
];

export const INITIAL_USER: AppUserProfile = {
  id: 'user_aarav_01',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@nepaliculture.org',
  phone: '+977 9841234567',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  currentRole: 'general',
  locationPref: 'Kathmandu Valley',
  interests: ['Traditional Music', 'Traditional Dance', 'Musical Instruments', 'Cultural Festival'],
  savedEventIds: ['ev_01', 'ev_03', 'ev_05'],
  performerProfile: {
    discipline: 'Folk & Classical Sarangi / Bansuri',
    skills: ['Sarangi Master', 'Nepali Bansuri (Flute)', 'Folk Improvisation', 'Raga Bhairavi & Malshree'],
    experienceLevel: 'Practitioner (3-7 yrs)',
    bio: 'Passionate multi-instrumentalist trained under traditional Gandharva musicians in Pokhara and Kathmandu. Dedicated to reviving ancient seasonal Nepali ragas and collaborating with modern ensembles.',
    performanceHistory: [
      {
        year: '2025',
        event: 'Patan Museum Heritage Music Night',
        role: 'Solo Sarangi Performer',
        location: 'Keshav Narayan Chowk, Patan'
      },
      {
        year: '2024',
        event: 'Phewa Folk Festival',
        role: 'Lead Instrumentalist',
        location: 'Lakeside, Pokhara'
      }
    ],
    mediaPortfolio: [
      {
        type: 'photo',
        url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
        title: 'Sarangi Resonance at Patan Durbar'
      },
      {
        type: 'audio',
        url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3',
        title: 'Seasonal Malshree Dhun (Acoustic Sample)'
      }
    ],
    availabilityStatus: 'Available for Bookings',
    location: 'Lalitpur, Bagmati Province',
    isVerifiedPractitioner: true,
    publicContact: true
  },
  privacy: {
    showEmailPublicly: false,
    showPhonePublicly: false,
    allowDirectInquiries: true
  }
};

export const DEMO_ACCOUNTS: AppUserProfile[] = [
  INITIAL_USER,
  {
    id: 'user_sita_org',
    name: 'Sita Poudel',
    email: 'sita.poudel@livingtraditions.org.np',
    phone: '+977 9851098765',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    currentRole: 'organizer',
    locationPref: 'Lalitpur, Patan',
    interests: ['Performing Arts', 'Workshop', 'Cultural Festival', 'Exhibition'],
    savedEventIds: ['ev_01', 'ev_02'],
    privacy: {
      showEmailPublicly: true,
      showPhonePublicly: true,
      allowDirectInquiries: true
    }
  },
  {
    id: 'user_bikash_perf',
    name: 'Bikash Gandharva',
    email: 'bikash.gandharva@batulechaur.np',
    phone: '+977 9860112233',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    currentRole: 'performer',
    locationPref: 'Pokhara, Kaski',
    interests: ['Traditional Music', 'Musical Instruments', 'Folk Theatre'],
    savedEventIds: ['ev_02', 'ev_04'],
    performerProfile: {
      discipline: 'Batulechaur Sarangi & Folk Ballads',
      skills: ['Gaine Repertoire', 'Improvised Karkha', 'Arbaja', 'Jhyaure Dhun'],
      experienceLevel: 'Senior Guru / Master (8+ yrs)',
      bio: '6th generation custodian of Gandharva storytelling and Sarangi music from Batulechaur, Kaski. Actively mentoring youth and leading heritage documentation.',
      performanceHistory: [
        {
          year: '2025',
          event: 'National Folk Symphony Nepal',
          role: 'Master Soloist',
          location: 'Kathmandu'
        }
      ],
      mediaPortfolio: [
        {
          type: 'video',
          url: 'https://youtube.com/watch?v=sample-gandharva',
          title: 'Batulechaur Heritage Karkha Live'
        }
      ],
      availabilityStatus: 'Available for Bookings',
      location: 'Pokhara, Gandaki Province',
      isVerifiedPractitioner: true,
      publicContact: true
    },
    privacy: {
      showEmailPublicly: true,
      showPhonePublicly: false,
      allowDirectInquiries: true
    }
  },
  {
    id: 'user_tara_vol',
    name: 'Tara Gurung',
    email: 'tara.gurung@youthnepal.org',
    phone: '+977 9803445566',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    currentRole: 'general',
    locationPref: 'Gandaki Province',
    interests: ['Traditional Dance', 'Storytelling', 'Cultural Food', 'Traditional Games'],
    savedEventIds: ['ev_03', 'ev_06'],
    privacy: {
      showEmailPublicly: false,
      showPhonePublicly: false,
      allowDirectInquiries: false
    }
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif_1',
    title: 'Registration Confirmed 🎉',
    message: 'Your spot for "Sacred Charya Nritya Masterclass & Living Mandala Workshop" is confirmed. Your digital entry pass is ready!',
    type: 'registration',
    timestamp: '15 mins ago',
    isRead: false,
    linkAction: { view: 'profile' }
  },
  {
    id: 'notif_2',
    title: 'Performer Callout Alert 🎻',
    message: 'Himalayan Echoes Ensemble is looking for 4 traditional Sarangi & Bansuri players for the upcoming Indra Jatra Cultural Eve.',
    type: 'recommendation',
    timestamp: '2 hours ago',
    isRead: false,
    linkAction: { view: 'event-detail', id: 'ev_02' }
  },
  {
    id: 'notif_3',
    title: 'Upcoming Cultural Reminder',
    message: 'Biska Jatra Cultural Documentation Walk starts tomorrow at 8:00 AM at Nyatapola Square, Bhaktapur.',
    type: 'reminder',
    timestamp: '1 day ago',
    isRead: true,
    linkAction: { view: 'event-detail', id: 'ev_03' }
  }
];

export const INITIAL_ACTIVITIES: CulturalActivity[] = [
  {
    id: 'ev_01',
    title: 'Sacred Charya Nritya Masterclass & Living Mandala',
    slug: 'charya-nritya-masterclass-patan',
    tagline: 'Experience the 1,000-year-old esoteric Buddhist tantric dance of the Kathmandu Valley',
    category: 'Traditional Dance',
    participationTypes: ['attend', 'learn', 'volunteer'],
    coverImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80'
    ],
    venue: 'Patan Museum Courtyard (Keshav Narayan Chowk)',
    address: 'Patan Durbar Square, Mangalbazar',
    municipality: 'Lalitpur Metropolitan City',
    district: 'Lalitpur',
    province: 'Bagmati Province',
    coordinates: { lat: 27.6744, lng: 85.3255 },
    isOnline: false,
    startDate: '2026-08-18',
    endDate: '2026-08-19',
    startTime: '10:00 AM',
    endTime: '4:30 PM',
    isToday: true,
    isThisWeek: true,
    registrationDeadline: '2026-08-17',
    priceType: 'paid',
    priceAmountNPR: 750,
    priceNote: 'Includes traditional vegetarian lunch, mudra booklet, and practice bells',
    capacityTotal: 45,
    registeredCount: 38,
    skillLevel: 'beginner',
    audienceType: 'Youth, Cultural Students, Researchers & Families',
    about: 'Join Venerable Master Prajwol Ratna Vajracharya and guest traditional scholars in an immersive 2-day practical workshop on Charya Giti and Nritya. Participants will discover the secret mudras (hand gestures), rhythmic footwork, and singing practices that have been preserved inside Newar Vajrayana monasteries for over a millennium.',
    highlights: [
      'Authentic mudra and posture instruction by 10th-generation Vajracharya masters',
      'Live demonstration with traditional ritual instruments (Taa, Dhimay, and Bell)',
      'Guided meditation through ancient physical movement',
      'Certificate of Cultural Participation from Patan Heritage Trust'
    ],
    culturalContext: {
      traditionName: 'Charya Nritya (चर्या नृत्य)',
      communityOrRegion: 'Newar Vajrayana Buddhist Tradition (Kathmandu Valley)',
      significanceSummary: 'Charya Nritya is a meditative devotional dance where the dancer embodies the compassionate qualities of enlightened deities such as Avalokiteshvara, Tara, and Manjushree. Once kept strictly secret inside monastic Baha courtyards, it is now shared for cultural education and preservation.',
      historicalOrigin: 'Dating back to the Lichhavi and Malla dynasties (8th–14th century), this ritual art combines Sanskrit verse with rigorous kinetic disciplines.',
      culturalEtiquette: [
        'Please remove leather shoes and accessories before entering the sacred chowk floor',
        'Photography is permitted only during designated interactive session segments',
        'Wear modest, comfortable traditional or loose attire suitable for physical stretching'
      ],
      verifiedSource: 'Verified by Nepal Heritage Conservation Council & Vajrayana Buddhist Society',
      isVerified: true
    },
    volunteerRequirements: [
      {
        id: 'vol_01_1',
        roleName: 'Heritage Hospitality & Registration Host',
        countNeeded: 4,
        countFilled: 2,
        perks: ['Free workshop admission', 'Traditional meal', 'Honorary Volunteer Certificate', 'Direct mentoring with masters'],
        hoursPerDay: '5 hours',
        requirements: ['Fluent in Nepali or English', 'Respectful demeanor', 'Punctual at Patan Museum'],
        status: 'open'
      }
    ],
    organizer: {
      id: 'org_patan_heritage',
      name: 'Patan Living Traditions Trust',
      organizationType: 'Cultural Trust',
      isVerified: true,
      badgeType: 'Verified Organizer',
      avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=200&q=80',
      bio: 'Non-profit cultural institution safeguarding intangible Newar heritage, ancient dances, and indigenous crafts through community-driven youth workshops.',
      establishedYear: 2012,
      location: 'Patan, Lalitpur',
      contactEmail: 'contact@patanlivingtraditions.org',
      contactPhone: '+977 1 5522334',
      socialLinks: {
        website: 'https://patanlivingtraditions.org'
      }
    },
    isFeatured: true,
    isTrending: true,
    isVerifiedEvent: true,
    status: 'active',
    createdAt: '2026-08-01',
    tags: ['Charya Dance', 'Newar Culture', 'Buddhist Art', 'Patan Durbar', 'Intangible Heritage'],
    likesCount: 142
  },
  {
    id: 'ev_02',
    title: 'Sarangi & Bansuri Symphony: Mountain Folk Gathering',
    slug: 'sarangi-bansuri-symphony-pokhara',
    tagline: 'Live traditional folk concert, open masterclass, and stage opportunities for young instrumentalists',
    category: 'Musical Instruments',
    participationTypes: ['attend', 'learn', 'perform'],
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80'
    ],
    venue: 'Phewa Lakeside Cultural Amphitheatre',
    address: 'Lakeside Baidam, Ward 6',
    municipality: 'Pokhara Metropolitan City',
    district: 'Kaski (Pokhara)',
    province: 'Gandaki Province',
    coordinates: { lat: 28.2096, lng: 83.9587 },
    isOnline: false,
    startDate: '2026-08-22',
    endDate: '2026-08-23',
    startTime: '3:00 PM',
    endTime: '8:30 PM',
    isToday: false,
    isThisWeek: true,
    registrationDeadline: '2026-08-20',
    priceType: 'free',
    priceAmountNPR: 0,
    priceNote: 'Free entry for all open seating. VIP acoustic workshop passes require prior online registration.',
    capacityTotal: 300,
    registeredCount: 245,
    skillLevel: 'all',
    audienceType: 'Open to All: Music lovers, Travelers, Students, Musicians',
    about: 'An acoustic celebration of the Gandharva storytelling lineage, Tamang Selo beats, and Gurung Rodhi melodies under the backdrop of the Annapurna range. Featuring master Sarangi virtuosos from Batulechaur alongside rising folk fusion artists.',
    highlights: [
      'Sunset acoustic concert overlooking Phewa Lake',
      'Hands-on instrument petting zoo: Try holding and playing a Sarangi, Arbajo, Murchunga, and Bansuri',
      'Interactive panel: The Social History of Gandharvas as Traveling Messengers of Nepal',
      'Open stage jam for registered traditional performers'
    ],
    culturalContext: {
      traditionName: 'Gandharva & Himalayan Folk Music (गन्धर्व संगीत परम्परा)',
      communityOrRegion: 'Gandharva Community & Western Hills (Kaski, Tanahun, Lamjung)',
      significanceSummary: 'Historically, the Gandharvas were the wandering minstrels and news carriers of rural Nepal, passing songs (Karkha) commemorating bravery, love, and community chronicles with the 4-stringed Sarangi carved from wood.',
      historicalOrigin: 'Centuries-old oral tradition essential to the collective memory of the Himalayan mid-hills.',
      culturalEtiquette: [
        'Support local artisans: Handcrafted authentic miniature and full-size Sarangis will be on display',
        'Respect the performers during storytelling ballads'
      ],
      verifiedSource: 'Verified by Gandaki Folk Academy & Batulechaur Music Preservation Guild',
      isVerified: true
    },
    performerRequirements: [
      {
        id: 'perf_02_1',
        roleName: 'Traditional Sarangi / Murchunga Folk Player',
        discipline: 'Sarangi / Folk Strings',
        countNeeded: 4,
        countFilled: 2,
        compensation: 'Honorarium of NPR 6,000 + Travel Support + Stage Exposure',
        applicationDeadline: '2026-08-19',
        requirements: ['Proficient in classical Nepali folk scales (e.g. Jhyaure, Khyali, Resham Firiri)', 'Ability to jam in group ensemble'],
        auditionInstructions: 'Upload a 1-minute audio/video sample or link your Sanskriti performer portfolio.',
        status: 'open'
      },
      {
        id: 'perf_02_2',
        roleName: 'Folk Flutist (Nepali Bansuri)',
        discipline: 'Bamboo Flute',
        countNeeded: 2,
        countFilled: 1,
        compensation: 'Honorarium of NPR 6,000 + Certificate',
        applicationDeadline: '2026-08-19',
        requirements: ['Experience playing live acoustic flute in traditional mountain melodies'],
        auditionInstructions: 'Provide sample link or performer ID in Sanskriti platform.',
        status: 'open'
      }
    ],
    organizer: {
      id: 'org_gandaki_sound',
      name: 'Gandaki Folk Arts Guild',
      organizationType: 'School / Academy',
      isVerified: true,
      badgeType: 'Verified Cultural Practitioner',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      bio: 'Collective of multi-generational Gandharva musicians and researchers training young youth in indigenous acoustics and folk poetry in Pokhara.',
      establishedYear: 2008,
      location: 'Batulechaur, Pokhara',
      contactEmail: 'gandakifolk@gmail.com',
      contactPhone: '+977 61 445566'
    },
    isFeatured: true,
    isTrending: true,
    isVerifiedEvent: true,
    status: 'active',
    createdAt: '2026-08-03',
    tags: ['Sarangi', 'Bansuri', 'Pokhara', 'Folk Music', 'Open Audition'],
    likesCount: 289
  },
  {
    id: 'ev_03',
    title: 'Mithila Folk Painting Masterclass & Kohbar Symbolism',
    slug: 'mithila-folk-painting-janakpur',
    tagline: 'Learn the sacred natural pigment techniques and cosmic symbols of Mithilanchal',
    category: 'Exhibition',
    participationTypes: ['attend', 'learn', 'volunteer'],
    coverImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80'
    ],
    venue: 'Janakpurdham Cultural Pavilion & Janaki Mandir Grounds',
    address: 'Station Road, Ward 4',
    municipality: 'Janakpurdham Sub-Metropolitan City',
    district: 'Dhanusha (Janakpur)',
    province: 'Madhesh Province',
    coordinates: { lat: 26.7271, lng: 85.9238 },
    isOnline: false,
    startDate: '2026-08-25',
    endDate: '2026-08-27',
    startTime: '9:30 AM',
    endTime: '3:30 PM',
    isToday: false,
    isThisWeek: false,
    registrationDeadline: '2026-08-24',
    priceType: 'paid',
    priceAmountNPR: 500,
    priceNote: 'Includes handmade Lokta paper canvas, bamboo nib brushes, natural mud/plant dyes, and tea',
    capacityTotal: 50,
    registeredCount: 31,
    skillLevel: 'all',
    audienceType: 'Artists, Families, Young Creators, Art Collectors',
    about: 'Immerse yourself in the sacred art form passed down from grandmothers to daughters in the Mithila plains of Nepal. Led by senior female artists from Kuwa village and Janakpur Women Development Center, participants will grind natural colors from marigolds, turmeric, and soot, and paint traditional motifs (Kohbar, Fish of Prosperity, Lotus, Peacock).',
    highlights: [
      'Step-by-step guidance in the Kasni (line work) and Bharni (color filling) Mithila styles',
      'Understanding the cosmic meaning of Kohbar marriage chamber wall art',
      'Create your own take-home Mithila masterpiece on Nepali Lokta parchment',
      'Exhibition featuring rare archival Mithila textiles and clay sculptures'
    ],
    culturalContext: {
      traditionName: 'Mithila Painting (मिथिला / मधुबनी कला)',
      communityOrRegion: 'Maithil Community (Janakpur, Dhanusha, Mahottari, Siraha)',
      significanceSummary: 'Dating back to the Ramayana era, Mithila painting is an indigenous ritual visual language traditionally painted on mud walls during weddings, Chhath, and harvest festivals to invite divine blessings and celebrate harmony with nature.',
      historicalOrigin: 'Ancient Mithila civilization centred around Janakpurdham.',
      culturalEtiquette: [
        'Treat natural colors and brushes with care and mindfulness',
        'Learn the story behind symbols before painting them on canvas'
      ],
      verifiedSource: 'Verified by Janakpur Women Development Center (JWDC) & Madhesh Cultural Academy',
      isVerified: true
    },
    volunteerRequirements: [
      {
        id: 'vol_03_1',
        roleName: 'Exhibition Guide & Language Assistant (Maithili-Nepali-English)',
        countNeeded: 3,
        countFilled: 1,
        perks: ['Full workshop access', 'Mithila art kit', 'Official certificate', 'Local transport stipend'],
        hoursPerDay: '4 hours',
        requirements: ['Comfortable explaining paintings to visitors', 'Friendly & enthusiastic'],
        status: 'open'
      }
    ],
    organizer: {
      id: 'org_mithila_heritage',
      name: 'Mithila Heritage Collective',
      organizationType: 'Guthi / Community',
      isVerified: true,
      badgeType: 'Community Organization',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      bio: 'Grassroots cooperative empowering female folk artists across Madhesh Province and preserving sacred iconography.',
      establishedYear: 1994,
      location: 'Janakpurdham, Madhesh Province',
      contactEmail: 'contact@mithilaheritage.org',
      contactPhone: '+977 41 520890'
    },
    isFeatured: true,
    isTrending: false,
    isVerifiedEvent: true,
    status: 'upcoming',
    createdAt: '2026-08-05',
    tags: ['Mithila Art', 'Janakpur', 'Natural Dyes', 'Folk Painting', 'Madhesh'],
    likesCount: 198
  },
  {
    id: 'ev_04',
    title: 'Tharu Sakhiya Dance & Stick Rhythm Workshop',
    slug: 'tharu-sakhiya-dance-chitwan',
    tagline: 'Discover the vibrant community dance, Dholak beats, and stick-tapping traditions of Terai Tharus',
    category: 'Traditional Dance',
    participationTypes: ['attend', 'learn', 'perform', 'volunteer'],
    coverImage: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80'
    ],
    venue: 'Sauraha Tharu Cultural Museum & Village Arena',
    address: 'Hathigauda Marg, Sauraha',
    municipality: 'Ratnanagar Municipality',
    district: 'Chitwan',
    province: 'Bagmati Province',
    coordinates: { lat: 27.5794, lng: 84.4984 },
    isOnline: false,
    startDate: '2026-08-20',
    endDate: '2026-08-21',
    startTime: '4:00 PM',
    endTime: '7:30 PM',
    isToday: false,
    isThisWeek: true,
    registrationDeadline: '2026-08-19',
    priceType: 'paid',
    priceAmountNPR: 300,
    priceNote: 'Directly supports local Tharu youth cultural troupe; includes traditional Anadi rice treat & Ghonghi snack tasting',
    capacityTotal: 80,
    registeredCount: 52,
    skillLevel: 'all',
    audienceType: 'Families, Youth, Travelers & Dancers of all backgrounds',
    about: 'An energetic, rhythm-packed evening celebrating the agricultural songs, vibrant attire, silver jewelry, and synchronized stick-dance (Lathi Nach) of the Tharu community indigenous to the Terai forests and rivers.',
    highlights: [
      'Learn the multi-layered clapping and stick rhythms under the direction of elder Guru',
      'Try on traditional Tharu ornaments, hand-woven Jhula costumes, and peacock feather headdresses',
      'Hear stories of indigenous coexistence with the jungle and wildlife',
      'Grand bonfire finale circle where everyone participates'
    ],
    culturalContext: {
      traditionName: 'Sakhiya & Lathi Dance (सखिया र लाठी नाच)',
      communityOrRegion: 'Tharu Indigenous Community (Chitwan, Dang, Kailali, Bardiya)',
      significanceSummary: 'Sakhiya is historically performed during Dashain and Maghi festivals by young women and men, dramatizing stories of creation, nature spirits, and agricultural planting cycles accompanied by heavy Madal drums.',
      historicalOrigin: 'One of Nepal’s oldest indigenous ethnic performance traditions.',
      culturalEtiquette: [
        'Respect the sacred dance circle and avoid interrupting the main Madal player while in prayer',
        'Handle wooden sticks safely during the rhythmic drills'
      ],
      verifiedSource: 'Verified by Chitwan Tharu Cultural Society & Tharu Commission Archive',
      isVerified: true
    },
    performerRequirements: [
      {
        id: 'perf_04_1',
        roleName: 'Tharu Madal & Manjira Percussionists',
        discipline: 'Folk Percussion',
        countNeeded: 3,
        countFilled: 1,
        compensation: 'NPR 4,500 per show + Costume kit + Meals',
        applicationDeadline: '2026-08-18',
        requirements: ['Experience with traditional fast-paced Tharu talas and call-and-response songs'],
        auditionInstructions: 'Submit a short clip or request an in-person audition slot at Sauraha Cultural Hall.',
        status: 'open'
      }
    ],
    organizer: {
      id: 'org_tharu_chitwan',
      name: 'Tharu Community Heritage Society',
      organizationType: 'Guthi / Community',
      isVerified: true,
      badgeType: 'Community Organization',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      bio: 'Dedicated to revitalizing Tharu language, indigenous ecological knowledge, and performing arts across Chitwan Valley.',
      establishedYear: 2001,
      location: 'Sauraha, Chitwan',
      contactEmail: 'tharuheritage.sauraha@gmail.com',
      contactPhone: '+977 56 580123'
    },
    isFeatured: true,
    isTrending: true,
    isVerifiedEvent: true,
    status: 'active',
    createdAt: '2026-08-04',
    tags: ['Tharu Dance', 'Stick Dance', 'Chitwan', 'Terai Culture', 'Indigenous Heritage'],
    likesCount: 167
  },
  {
    id: 'ev_05',
    title: 'Dhime Percussion & Bhushya Rhythm Intensive: Youth Guild',
    slug: 'dhime-percussion-bhaktapur',
    tagline: 'Master the thundering festival beats of Bhaktapur’s ancient Newar quarters',
    category: 'Musical Instruments',
    participationTypes: ['attend', 'learn', 'perform', 'volunteer'],
    coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'
    ],
    venue: 'Taumadhi Square (Front of Nyatapola Temple)',
    address: 'Taumadhi Tol, Ward 4',
    municipality: 'Bhaktapur Municipality',
    district: 'Bhaktapur',
    province: 'Bagmati Province',
    coordinates: { lat: 27.6713, lng: 85.4298 },
    isOnline: false,
    startDate: '2026-08-29',
    endDate: '2026-08-30',
    startTime: '7:00 AM',
    endTime: '11:30 AM',
    isToday: false,
    isThisWeek: false,
    registrationDeadline: '2026-08-28',
    priceType: 'free',
    priceAmountNPR: 0,
    priceNote: 'Supported by Bhaktapur Municipality Youth Cultural Fund. Free training and instrument loan provided.',
    capacityTotal: 60,
    registeredCount: 48,
    skillLevel: 'beginner',
    audienceType: 'Teenagers, College Students, Music Enthusiasts',
    about: 'Ever watched the grand chariots of Indra Jatra or Biska Jatra and felt the chest-thumping echo of the giant Dhime drums? This intensive 2-morning boot camp introduces young learners to the posture, stick techniques (Luchhu), bronze cymbals (Bhushya & Chhusya), and energetic footwork of Newar festival marching bands.',
    highlights: [
      'Hands-on practice with authentic seasoned jackfruit-wood Dhime drums',
      'Learn classic rhythmic bol syllables: "Dha-Tin-Na-Dha, Ta-Na-Dha"',
      'March together in a youth mini-parade around Bhaktapur Durbar Square',
      'Open to all castes and genders — breaking traditional barriers for youth preservation'
    ],
    culturalContext: {
      traditionName: 'Dhimay Baja Tradition (धिमे बाजा परम्परा)',
      communityOrRegion: 'Newar Community (Bhaktapur, Kathmandu, Lalitpur, Kirtipur)',
      significanceSummary: 'The Dhime is considered the king of Newar percussion instruments, dedicated to the deity of music and dance, Lord Nasadyo. Its thunderous sound is believed to ward off negative spirits and energize community solidarity during Jatras.',
      historicalOrigin: 'Malla Era (12th - 18th Century) communal defense and festival mobilization system.',
      culturalEtiquette: [
        'Bow respectfully to the drum and instrument altar before picking up the sticks',
        'Avoid stepping over any traditional musical instrument'
      ],
      verifiedSource: 'Verified by Bhaktapur Dhimay Preservation Samaj & Nasadyo Guthi',
      isVerified: true
    },
    performerRequirements: [
      {
        id: 'perf_05_1',
        roleName: 'Lead Dhime & Bhushya Mentors / Junior Demonstrators',
        discipline: 'Newar Percussion',
        countNeeded: 6,
        countFilled: 3,
        compensation: 'Honorarium of NPR 5,000 + Commendation Plaque',
        applicationDeadline: '2026-08-26',
        requirements: ['At least 2 years of active Jatra playing experience with local Guthi'],
        auditionInstructions: 'Submit phone recording of traditional Dhimay beat variation.',
        status: 'open'
      }
    ],
    organizer: {
      id: 'org_bhaktapur_dhimay',
      name: 'Bhaktapur Youth Heritage Guild',
      organizationType: 'Guthi / Community',
      isVerified: true,
      badgeType: 'Verified Organizer',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      bio: 'Youth-led association in Bhaktapur dedicated to passing down sacred percussion, woodcarving, and brick architectural preservation.',
      establishedYear: 2015,
      location: 'Taumadhi, Bhaktapur',
      contactEmail: 'youth@bhaktapurheritage.org',
      contactPhone: '+977 1 6612345'
    },
    isFeatured: false,
    isTrending: true,
    isVerifiedEvent: true,
    status: 'upcoming',
    createdAt: '2026-08-06',
    tags: ['Dhime', 'Bhaktapur', 'Percussion', 'Newar Music', 'Youth Workshop'],
    likesCount: 312
  },
  {
    id: 'ev_06',
    title: 'Tamang Selo & Damphu Rhythms Cultural Celebration',
    slug: 'tamang-selo-damphu-kathmandu',
    tagline: 'Celebrate the soulful oral literature, Damphu drum beats, and circular dance of the Tamang people',
    category: 'Traditional Music',
    participationTypes: ['attend', 'learn', 'perform', 'volunteer'],
    coverImage: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80'
    ],
    venue: 'Boudha Stupa Cultural Pavilion & Heritage Garden',
    address: 'Boudha Circle, Ward 6',
    municipality: 'Kathmandu Metropolitan City',
    district: 'Kathmandu',
    province: 'Bagmati Province',
    coordinates: { lat: 27.7215, lng: 85.3620 },
    isOnline: false,
    startDate: '2026-08-28',
    endDate: '2026-08-28',
    startTime: '2:00 PM',
    endTime: '7:00 PM',
    isToday: false,
    isThisWeek: false,
    registrationDeadline: '2026-08-27',
    priceType: 'free',
    priceAmountNPR: 0,
    priceNote: 'Open public cultural festival with optional tea and Butter Tea hospitality tasting',
    capacityTotal: 400,
    registeredCount: 290,
    skillLevel: 'all',
    audienceType: 'General Public, Youth, Folk Researchers & Tourists',
    about: 'An afternoon of vibrant Tamang Selo melodies, Damphu playing demonstrations, Tamba oral poetry, and colorful traditional attire with lungis, patukas, and turquoise coral jewelry.',
    highlights: [
      'Tamba Storyteller recounting the genesis legend of the first Damphu made by Peng Dorje',
      'Damphu construction workshop: how goatskin and wild wood are crafted by Himalayan artisans',
      'Open circular Selo dance with audience participation',
      'Tasting of traditional Tamang cuisine (Alu Dum, Gundruk Sandheko, Butter Tea)'
    ],
    culturalContext: {
      traditionName: 'Tamang Selo & Damphu Tradition (तामाङ सेलो र डम्फु)',
      communityOrRegion: 'Tamang Indigenous Community (Rasuwa, Nuwakot, Sindhupalchok, Makwanpur, Kavre)',
      significanceSummary: 'Tamang Selo is the lyrical folk expression of the Tamang people, reflecting mountain life, courtship, philosophy, and historical struggles. The round handheld Damphu drum, topped with a wooden bird (Daphne), is sacred to every Tamang household ceremony.',
      historicalOrigin: 'Ancient Himalayan indigenous oral song cycles.',
      culturalEtiquette: [
        'Join the circular dance in an orderly and welcoming spirit',
        'Respect the Tamba oral elders when reciting genealogical stanzas'
      ],
      verifiedSource: 'Verified by Nepal Tamang Ghedung & Intangible Cultural Heritage Desk',
      isVerified: true
    },
    performerRequirements: [
      {
        id: 'perf_06_1',
        roleName: 'Young Tamang Selo Dancers & Tungna Player',
        discipline: 'Selo Dance / String Instruments',
        countNeeded: 8,
        countFilled: 4,
        compensation: 'Honorarium of NPR 5,500 + Certificate + Traditional refreshments',
        applicationDeadline: '2026-08-24',
        requirements: ['Familiarity with traditional step counts (3-beat & 4-beat Selo patterns)'],
        auditionInstructions: 'Upload a 1-minute dance snippet or portfolio link in Sanskriti.',
        status: 'open'
      }
    ],
    organizer: {
      id: 'org_tamang_heritage',
      name: 'Nepal Tamang Heritage Guild',
      organizationType: 'Guthi / Community',
      isVerified: true,
      badgeType: 'Community Organization',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      bio: 'Socio-cultural organisation dedicated to documenting Tamang linguistics, Bon/Buddhist rituals, and performing arts.',
      establishedYear: 1990,
      location: 'Boudha, Kathmandu',
      contactEmail: 'tamangheritage@nepal.org',
      contactPhone: '+977 1 4481234'
    },
    isFeatured: false,
    isTrending: false,
    isVerifiedEvent: true,
    status: 'upcoming',
    createdAt: '2026-08-07',
    tags: ['Tamang Selo', 'Damphu', 'Boudha', 'Folk Dance', 'Tungna'],
    likesCount: 145
  },
  {
    id: 'ev_07',
    title: 'Himalayan Mani Rimdu Mask Dance & Sherpa Culture Immersion',
    slug: 'mani-rimdu-sherpa-tengboche',
    tagline: 'Experience the monastic sacred Cham mask dances and alpine rituals of the Everest Khumbu region',
    category: 'Cultural Festival',
    participationTypes: ['attend', 'volunteer'],
    coverImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    ],
    venue: 'Tengboche Monastery Courtyard & Khumjung Heritage Hall',
    address: 'Tengboche, Khumbu Pasanglhamu Ward 4',
    municipality: 'Khumbu Pasanglhamu Rural Municipality',
    district: 'Solukhumbu',
    province: 'Koshi Province',
    coordinates: { lat: 27.8358, lng: 86.7645 },
    isOnline: false,
    startDate: '2026-09-12',
    endDate: '2026-09-15',
    startTime: '8:00 AM',
    endTime: '5:00 PM',
    isToday: false,
    isThisWeek: false,
    registrationDeadline: '2026-09-01',
    priceType: 'free',
    priceAmountNPR: 0,
    priceNote: 'Monastery admission free; voluntary donations for butter lamps and monastic school appreciated',
    capacityTotal: 250,
    registeredCount: 180,
    skillLevel: 'all',
    audienceType: 'Trekkers, Culture Enthusiasts, Photographers, Monastic Scholars',
    about: 'Mani Rimdu is the most significant 19-day festival of the Sherpa community in the high Everest region. At Tengboche Monastery, monks perform dramatic masked Cham dances symbolizing the victory of wisdom and compassion over destructive worldly forces.',
    highlights: [
      'Witness the unveiling of the sacred Sand Mandala created over weeks',
      'The dramatic 13-scene monastic masked Cham dances with long Dungchen horns and cymbals',
      'Fire Puja (Jinsak) blessing ceremony for universal peace and mountain protection',
      'Authentic Sherpa cultural evening with traditional Rikikur (potato pancakes) and salt tea'
    ],
    culturalContext: {
      traditionName: 'Mani Rimdu & Cham Mask Dance (मणि रिम्दु परम्परा)',
      communityOrRegion: 'Sherpa Buddhist Community (Solukhumbu / Everest Region)',
      significanceSummary: 'Founded in Rongbuk and brought to Tengboche in the early 20th century, Mani Rimdu is a powerful ritual of physical empowerment and purification for the local mountain communities before winter sets in.',
      historicalOrigin: 'Nyingma tradition of Tibetan Buddhism.',
      culturalEtiquette: [
        'Always circumambulate the monastery, stupas, and mani stones clockwise',
        'Do not step over ceremonial items or touch monk dancers’ masks or sacred garments'
      ],
      verifiedSource: 'Verified by Tengboche Monastery Management Committee & Himalayan Cultural Trust',
      isVerified: true
    },
    volunteerRequirements: [
      {
        id: 'vol_07_1',
        roleName: 'Eco-Heritage & Trail Cleanliness Volunteer',
        countNeeded: 10,
        countFilled: 6,
        perks: ['Dormitory stay at Khumjung guest house', 'Meals with local volunteers', 'Special monastery blessing'],
        hoursPerDay: '4 hours',
        requirements: ['Must be physically fit for high altitude (3,800m+)', 'Zero-waste orientation'],
        status: 'open'
      }
    ],
    organizer: {
      id: 'org_khumbu_heritage',
      name: 'Tengboche Cultural Conservation Committee',
      organizationType: 'Cultural Trust',
      isVerified: true,
      badgeType: 'Verified Organizer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      bio: 'Preserving the intangible spiritual heritage, thangkas, and Cham choreography of Khumbu Pasanglhamu.',
      establishedYear: 1916,
      location: 'Tengboche, Solukhumbu',
      contactEmail: 'tengboche.heritage@khumbu.org',
      contactPhone: '+977 38 540101'
    },
    isFeatured: false,
    isTrending: false,
    isVerifiedEvent: true,
    status: 'upcoming',
    createdAt: '2026-08-08',
    tags: ['Mani Rimdu', 'Sherpa Culture', 'Solukhumbu', 'Mask Dance', 'Cham'],
    likesCount: 220
  },
  {
    id: 'ev_08',
    title: 'Far-Western Gaura Festival & Deuda Song Circle Workshop',
    slug: 'gaura-festival-deuda-kailali',
    tagline: 'Participate in the rhythmic step-dance, linked arm-in-arm Deuda songs, and Biruda rituals',
    category: 'Cultural Festival',
    participationTypes: ['attend', 'learn', 'perform'],
    coverImage: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80'
    ],
    venue: 'Dhangadhi Open Cultural Grounds',
    address: 'Airport Road, Ward 2',
    municipality: 'Dhangadhi Sub-Metropolitan City',
    district: 'Kailali',
    province: 'Sudurpashchim Province',
    coordinates: { lat: 28.6852, lng: 80.5986 },
    isOnline: false,
    startDate: '2026-09-02',
    endDate: '2026-09-04',
    startTime: '3:30 PM',
    endTime: '8:00 PM',
    isToday: false,
    isThisWeek: false,
    registrationDeadline: '2026-09-01',
    priceType: 'free',
    priceAmountNPR: 0,
    priceNote: 'Community-funded cultural celebration open to all age groups',
    capacityTotal: 500,
    registeredCount: 340,
    skillLevel: 'all',
    audienceType: 'Families, Youth, Folk Dancers, Poets & Community Members',
    about: 'Gaura is the signature festival of Far-Western Nepal (Sudurpashchim) and Karnali. Witness the hypnotic Deuda dance where men and women clasp hands, move in synchronized circles, and exchange spontaneous poetic couplets addressing life, love, folklore, and society.',
    highlights: [
      'Learn the 2-step and 3-step footwork of authentic Deuda dance',
      'Witness the preparation of "Biruda" (sacred sprouted 5-grain offering) and traditional singing',
      'Open poetic Deuda competition with prizes for witty folk lyricists',
      'Traditional Sudurpashchim dress exhibition (Ghanghara, Choli, and Dhacha)'
    ],
    culturalContext: {
      traditionName: 'Gaura Parva & Deuda Tradition (गौरा पर्व र देउडा परम्परा)',
      communityOrRegion: 'Khas Community of Sudurpashchim & Karnali (Baitadi, Darchula, Doti, Achham, Kailali)',
      significanceSummary: 'Gaura honours Goddess Gauri (Parvati) for marital prosperity, longevity, and agricultural fertility. Deuda is an intangible oral art form that unites entire villages in communal poetry and dance.',
      historicalOrigin: 'Ancient Khas Kingdom of Western Nepal.',
      culturalEtiquette: [
        'Step in harmony with the circle leader and avoid breaking the interlocking hand chain abruptly',
        'Respect the rhyming meters during impromptu song exchanges'
      ],
      verifiedSource: 'Verified by Sudurpashchim Cultural Council & Deuda Academy',
      isVerified: true
    },
    performerRequirements: [
      {
        id: 'perf_08_1',
        roleName: 'Deuda Geet Lead Singer & Circle Choralist',
        discipline: 'Folk Vocalist / Deuda',
        countNeeded: 5,
        countFilled: 2,
        compensation: 'Honorarium of NPR 5,000 + Commemorative Shawl',
        applicationDeadline: '2026-08-30',
        requirements: ['Strong vocal projection', 'Knowledge of traditional Khas dialect couplets and metrics'],
        auditionInstructions: 'Upload or record a 1-minute vocal stanza through Sanskriti.',
        status: 'open'
      }
    ],
    organizer: {
      id: 'org_sudurpashchim_arts',
      name: 'Sudurpashchim Cultural Foundation',
      organizationType: 'NGO',
      isVerified: true,
      badgeType: 'Verified Organizer',
      avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=200&q=80',
      bio: 'Preserving the language, oral epics (Bharat, Chait), and Deuda traditions of Far-Western Nepal.',
      establishedYear: 2011,
      location: 'Dhangadhi, Kailali',
      contactEmail: 'info@sudurpashchimculture.org',
      contactPhone: '+977 91 521456'
    },
    isFeatured: false,
    isTrending: true,
    isVerifiedEvent: true,
    status: 'upcoming',
    createdAt: '2026-08-09',
    tags: ['Gaura Festival', 'Deuda', 'Sudurpashchim', 'Kailali', 'Folk Songs'],
    likesCount: 184
  }
];

export const CULTURAL_HERITAGE_ENTRIES: CultureHeritageEntry[] = [
  {
    id: 'ch_01',
    nameEnglish: 'Charya Nritya (Devotional Buddhist Tantric Dance)',
    nameNepali: 'चर्या नृत्य',
    category: 'Traditional Dance',
    region: 'Kathmandu Valley (Patan, Kathmandu, Bhaktapur)',
    community: 'Newar Vajrayana Buddhist Priest Community (Vajracharya & Shakya)',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    summary: 'An ancient meditative classical dance form where the practitioner visualizes and physically embodies the enlightened qualities of deities through sacred mudras, Sanskrit stanzas, and rhythmic steps.',
    detailedContext: 'Preserved inside monastic courtyards (Bahis and Bahas) for over 1,000 years, Charya Nritya is unique in the Buddhist world as an unbroken living tradition connecting movement with esoteric meditation. Each posture represents an aspect of supreme wisdom and universal compassion.',
    instrumentsOrElements: ['Taa (Miniature bronze cymbals)', 'Dhimay', 'Damaru', 'Vajra & Ghanta (Bell)', 'Sacred crown & Silk attire'],
    keyFestivals: ['Gunla Holy Month', 'Samyak Mahadan', 'Indra Jatra', 'Buddha Jayanti'],
    culturalSignificance: 'Declared one of Nepal’s foremost intangible cultural treasures, combining Sanskrit poetry, yogic breath control, and ritual dance.',
    etiquette: [
      'Enter the performance area without leather items and footwear',
      'Maintain respectful silence during ritual invocations'
    ],
    isVerified: true,
    sourceAuthority: 'Nepal Heritage Conservation Council & Vajrayana Buddhist Society',
    relatedActivityIds: ['ev_01']
  },
  {
    id: 'ch_02',
    nameEnglish: 'Sarangi & Gandharva Folk Music Tradition',
    nameNepali: 'सारङ्गी र गन्धर्व लोक संगीत परम्परा',
    category: 'Musical Instruments',
    region: 'Western & Central Hills (Kaski, Lamjung, Tanahun, Kathmandu)',
    community: 'Gandharva Community',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    summary: 'The soulful 4-stringed bowed wooden instrument carved from single wood trunks (Saaj or Khirro), historically carrying the oral histories, folk tales, and news across mountain trails.',
    detailedContext: 'The Sarangi is the acoustic heartbeat of Nepali folk culture. Unlike Western violins, the strings are stopped from the side with the fingernail cuticle rather than pressed onto a fingerboard, producing its distinctive microtonal emotional slide (Meend).',
    instrumentsOrElements: ['Sarangi (4 strings)', 'Horsehair / Synthetic Bow', 'Arbajo', 'Murchunga', 'Khaijari'],
    keyFestivals: ['Dashain Malshree season', 'Tihar', 'Folk Music Melas', 'Chait Asar work songs'],
    culturalSignificance: 'The primary vehicle of community storytelling in Nepal, immortalizing folklore such as "Ghatu", "Karkha", and beloved folk ballads.',
    etiquette: [
      'Never place a traditional musical instrument on the bare floor carelessly',
      'Support traditional carvers and player families directly'
    ],
    isVerified: true,
    sourceAuthority: 'Batulechaur Folk Music Heritage Trust',
    relatedActivityIds: ['ev_02']
  },
  {
    id: 'ch_03',
    nameEnglish: 'Mithila Folk Painting & Kohbar Iconography',
    nameNepali: 'मिथिला लोक चित्रकला र कोहबर',
    category: 'Exhibition',
    region: 'Madhesh Province (Janakpurdham, Dhanusha, Mahottari)',
    community: 'Maithil Community',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    summary: 'A centuries-old ritual visual art tradition practiced predominantly by Maithil women, depicting cosmological diagrams, sacred flora, fauna, and epics using natural plant and mineral dyes.',
    detailedContext: 'Characterized by two-dimensional line work, bold geometric eyes, and zero empty space (filled with leaves, birds, and flowers), Mithila art captures fertility, blessings, and cosmic harmony in wedding chambers (Kohbar) and courtyards.',
    instrumentsOrElements: ['Bamboo twigs with cotton nibs', 'Natural pigments (Turmeric, Lampblack, Marigold, Indigo, Cow dung base)', 'Handmade Lokta Paper'],
    keyFestivals: ['Chhath Puja', 'Vivah Panchami', 'Jitiya', 'Sama Chakeva'],
    culturalSignificance: 'Globally recognized indigenous art tradition empowering local women artisans while passing ancestral cosmology to new generations.',
    etiquette: [
      'Understand the spiritual narrative of the painting before treating it merely as decoration',
      'Acknowledge individual master women painters by name'
    ],
    isVerified: true,
    sourceAuthority: 'Janakpur Women Development Center (JWDC)',
    relatedActivityIds: ['ev_03']
  },
  {
    id: 'ch_04',
    nameEnglish: 'Dhimay Baja & Newar Festival Percussion',
    nameNepali: 'धिमे बाजा र नेवार पर्व वाद्यवादन',
    category: 'Musical Instruments',
    region: 'Kathmandu Valley (Bhaktapur, Patan, Kathmandu, Kirtipur)',
    community: 'Newar Jyapu & Guthi Communities',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
    summary: 'The monumental festival drum of the Kathmandu Valley, played with a spiral cane stick and hand, leading processions during chariot festivals and masked dances.',
    detailedContext: 'Constructed from seasoned hollowed wood and goat hides with internal tuning paste (Manchha), the Dhime is always paired with Bhushya cymbals and Chhusya, creating a hypnotic syncopated groove that drives thousands during Biska and Indra Jatra.',
    instrumentsOrElements: ['Dhime drum', 'Luchhu (Curved Cane Stick)', 'Bhushya (Heavy bronze cymbals)', 'Chhusya', 'Ponga trumpet'],
    keyFestivals: ['Biska Jatra (Bhaktapur)', 'Indra Jatra', 'Rato Machhindranath Jatra', 'Yenya'],
    culturalSignificance: 'Symbolizes neighborhood pride, communal defense, and artistic discipline under the tutelage of Lord Nasadyo (deity of performing arts).',
    etiquette: [
      'Do not touch or play ritual drums without taking off footwear',
      'Follow the pace of the neighborhood Guthi elders during processions'
    ],
    isVerified: true,
    sourceAuthority: 'Bhaktapur Municipality Cultural Heritage Department',
    relatedActivityIds: ['ev_05']
  },
  {
    id: 'ch_05',
    nameEnglish: 'Tharu Sakhiya & Lathi Stick Dance',
    nameNepali: 'थारू सखिया र लाठी नाच',
    category: 'Traditional Dance',
    region: 'Terai Lowlands (Chitwan, Dang, Kailali, Bardiya, Nawalpur)',
    community: 'Indigenous Tharu Community',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80',
    summary: 'A communal harvest and festive dance performed in circles with wooden sticks, vibrant white-and-red embroidered costumes, and synchronized Madal drumming.',
    detailedContext: 'The Tharu people have lived in close harmony with the Terai forests for millennia. Their dances emulate the movements of birds, planting seasons, and self-defense drills against wildlife, backed by energetic choral singing.',
    instrumentsOrElements: ['Madal', 'Lathi (Polished wooden sticks)', 'Manjira (Cymbals)', 'Jhamt (Large bells)', 'Silver Hasuli & Tikka ornaments'],
    keyFestivals: ['Maghi (Tharu New Year)', 'Dashain / Sakhiya Season', 'Faguwa (Holi)'],
    culturalSignificance: 'One of the oldest surviving indigenous group performance traditions in South Asia.',
    etiquette: [
      'Respect the community village leaders (Badghar / Mahato)',
      'Ask permission before photographing ceremonial rituals'
    ],
    isVerified: true,
    sourceAuthority: 'Tharu Cultural Museum & Research Society',
    relatedActivityIds: ['ev_04']
  },
  {
    id: 'ch_06',
    nameEnglish: 'Deuda Song & Circular Dance Tradition',
    nameNepali: 'देउडा गीत र वृत्त नाच',
    category: 'Traditional Music',
    region: 'Sudurpashchim & Karnali Provinces (Baitadi, Doti, Achham, Jumla, Dhangadhi)',
    community: 'Khas Community of Far-Western & Karnali Nepal',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80',
    summary: 'An interlocking circular group dance and spontaneous rhyming poetic contest where dancers hold arms and move forward-and-backward with 1.5 step cadences.',
    detailedContext: 'Deuda (meaning 1.5 steps in local dialect) is both a dance and an oral literary competition. Dancers question and reply with witty stanzas reflecting contemporary politics, social issues, love, and ancient epics.',
    instrumentsOrElements: ['Dholak', 'Hudke drum', 'Bansuri', 'Choral Call-and-Response voices'],
    keyFestivals: ['Gaura Parva', 'Bisu', 'Maghe Sankranti', 'Local Melas'],
    culturalSignificance: 'Inscribed as a core regional living heritage preserving ancient Khas linguistic roots and communal cohesion.',
    etiquette: [
      'Step lightly and match the hand-locking posture of fellow participants',
      'Applaud witty linguistic stanzas during the poetic debate'
    ],
    isVerified: true,
    sourceAuthority: 'Deuda Academy of Sudurpashchim',
    relatedActivityIds: ['ev_08']
  }
];

export const INITIAL_REGISTRATIONS: EventRegistration[] = [
  {
    id: 'reg_101',
    eventId: 'ev_01',
    eventTitle: 'Sacred Charya Nritya Masterclass & Living Mandala',
    eventDate: '2026-08-18 (10:00 AM)',
    eventVenue: 'Patan Museum Courtyard, Lalitpur',
    eventImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
    userId: 'user_aarav_01',
    userName: 'Aarav Sharma',
    userEmail: 'aarav.sharma@nepaliculture.org',
    userPhone: '+977 9841234567',
    participationType: 'learn',
    ticketCount: 1,
    totalPaidNPR: 750,
    ticketCode: 'KS-PATAN-2026-889',
    status: 'confirmed',
    registeredAt: '2026-08-14 09:30 AM',
    qrPayload: 'https://kalasetu.nepal/verify/KS-PATAN-2026-889',
    notes: 'Vegetarian lunch preference indicated'
  }
];

export const INITIAL_PERFORMER_APPLICATIONS: PerformerApplication[] = [
  {
    id: 'app_perf_201',
    eventId: 'ev_02',
    eventTitle: 'Sarangi & Bansuri Symphony: Mountain Folk Gathering',
    requirementId: 'perf_02_1',
    roleName: 'Traditional Sarangi / Murchunga Folk Player',
    applicantId: 'user_aarav_01',
    applicantName: 'Aarav Sharma',
    applicantPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    discipline: 'Folk & Classical Sarangi',
    experienceYears: 5,
    portfolioLink: 'https://kalasetu.nepal/practitioner/aarav-sharma',
    sampleVideoUrl: 'https://youtu.be/sample-sarangi-nepal',
    coverLetter: 'Namaste! I have been practicing the Batulechaur Sarangi tradition for 5 years and regularly perform seasonal Malshree and Jhyaure pieces. I would love to contribute to the Mountain Folk Gathering.',
    appliedAt: '2026-08-12 04:15 PM',
    status: 'shortlisted',
    organizerNotes: 'Strong acoustic portfolio. Scheduled for rehearsal slot.'
  }
];
