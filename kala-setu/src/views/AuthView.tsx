import React, { useState } from 'react';
import {
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  Sparkles,
  Music,
  ShieldCheck,
  Building2,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2,
  HelpCircle,
  Layers,
  HeartHandshake
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_ACCOUNTS, POPULAR_DISTRICTS, PROVINCES_OF_NEPAL, ACTIVITY_CATEGORIES } from '../data/mockData';
import { ActivityCategory, UserRole } from '../types';

export const AuthView: React.FC = () => {
  const { login, signUp, setCurrentView, showToast } = useApp();

  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('aarav.sharma@nepaliculture.org');
  const [loginPassword, setLoginPassword] = useState('••••••••');
  const [rememberMe, setRememberMe] = useState(true);

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('+977 ');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regProvince, setRegProvince] = useState('Bagmati Province');
  const [regDistrict, setRegDistrict] = useState('Kathmandu');
  const [regRole, setRegRole] = useState<UserRole>('general');
  const [regDiscipline, setRegDiscipline] = useState('');
  const [regInterests, setRegInterests] = useState<ActivityCategory[]>([
    'Traditional Music',
    'Traditional Dance'
  ]);
  const [agreeTerms, setAgreeTerms] = useState(true);

  const toggleInterest = (cat: ActivityCategory) => {
    if (regInterests.includes(cat)) {
      setRegInterests(prev => prev.filter(c => c !== cat));
    } else {
      setRegInterests(prev => [...prev, cat]);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim()) {
      showToast('Please enter your email or phone number');
      return;
    }

    // Check if matches one of demo accounts, else construct clean user
    const matched = DEMO_ACCOUNTS.find(
      u => u.email.toLowerCase() === loginIdentifier.toLowerCase() || u.phone.includes(loginIdentifier)
    );

    if (matched) {
      login(matched);
    } else {
      // Create session for user
      login({
        id: `user_${Date.now()}`,
        name: loginIdentifier.includes('@') ? loginIdentifier.split('@')[0] : 'Cultural Member',
        email: loginIdentifier.includes('@') ? loginIdentifier : `${loginIdentifier}@kalasetu.np`,
        phone: '+977 9841234567',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        currentRole: 'general',
        locationPref: 'Kathmandu Valley',
        interests: ['Traditional Music', 'Traditional Dance'],
        savedEventIds: ['ev_01'],
        privacy: {
          showEmailPublicly: false,
          showPhonePublicly: false,
          allowDirectInquiries: true
        }
      });
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim()) {
      showToast('Please enter your full name');
      return;
    }
    if (!regEmail.trim()) {
      showToast('Please enter your email address');
      return;
    }
    if (regPassword && regPassword !== regConfirmPassword) {
      showToast('Passwords do not match');
      return;
    }
    if (!agreeTerms) {
      showToast('Please agree to community terms & cultural preservation ethics');
      return;
    }

    signUp({
      name: regName,
      email: regEmail,
      phone: regPhone,
      currentRole: regRole,
      locationPref: `${regDistrict}, ${regProvince}`,
      interests: regInterests,
      performerProfile: regRole === 'performer' ? {
        discipline: regDiscipline || 'Nepali Folk & Performing Artist',
        skills: ['Traditional Nepali Arts'],
        experienceLevel: 'Emerging (1-3 yrs)',
        bio: `${regName} is a practicing artist in ${regDistrict}.`,
        performanceHistory: [],
        mediaPortfolio: [],
        availabilityStatus: 'Available for Bookings',
        location: `${regDistrict}, ${regProvince}`,
        isVerifiedPractitioner: false,
        publicContact: true
      } : undefined
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-4xl mx-auto w-full space-y-8">
        
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-[#D35400] text-white font-serif font-black text-3xl rounded-2xl shadow-md">
            क
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2D3436] tracking-tight font-serif">
            Kala Setu <span className="text-[#D35400]">कला सेतु</span>
          </h1>
          <p className="text-sm text-[#636E72] max-w-md mx-auto">
            Nepal's Gateway to Living Cultural Traditions, Workshops, Auditions & Community Stewardship
          </p>
        </div>

        {/* 1-Click Demo Profiles Panel */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E6E0D8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D35400]" />
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#2D3436]">
                Instant 1-Click Demo Logins
              </h3>
            </div>
            <span className="text-[11px] text-[#636E72]">Click any profile to test roles instantly</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {DEMO_ACCOUNTS.map(account => {
              const isOrg = account.currentRole === 'organizer';
              const isPerf = account.currentRole === 'performer';
              return (
                <button
                  key={account.id}
                  onClick={() => login(account)}
                  className="p-3 bg-[#FAF7F2] hover:bg-[#F1EDE9] rounded-2xl border border-[#E6E0D8] hover:border-[#D35400] transition-all text-left flex items-start gap-3 cursor-pointer group shadow-2xs"
                >
                  <img
                    src={account.avatar}
                    alt={account.name}
                    className="w-10 h-10 rounded-xl object-cover border border-amber-300 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-xs text-[#2D3436] truncate group-hover:text-[#D35400] transition-colors">
                      {account.name}
                    </p>
                    <span
                      className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider mt-0.5 ${
                        isOrg
                          ? 'bg-red-100 text-red-800'
                          : isPerf
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {account.currentRole}
                    </span>
                    <p className="text-[10px] text-[#636E72] truncate mt-0.5">{account.locationPref}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Auth Form Card */}
        <div className="bg-white rounded-3xl border border-[#E6E0D8] shadow-sm overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-[#E6E0D8] bg-[#F8F5F2]">
            <button
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-4 text-center font-bold text-sm transition-colors cursor-pointer border-b-2 ${
                authMode === 'login'
                  ? 'border-[#D35400] text-[#D35400] bg-white'
                  : 'border-transparent text-[#636E72] hover:text-[#2D3436]'
              }`}
            >
              Sign In (लगइन)
            </button>
            <button
              onClick={() => setAuthMode('register')}
              className={`flex-1 py-4 text-center font-bold text-sm transition-colors cursor-pointer border-b-2 ${
                authMode === 'register'
                  ? 'border-[#D35400] text-[#D35400] bg-white'
                  : 'border-transparent text-[#636E72] hover:text-[#2D3436]'
              }`}
            >
              Create Account (नयाँ दर्ता)
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {/* LOGIN FORM */}
            {authMode === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-5 max-w-md mx-auto">
                <div className="text-center space-y-1">
                  <h2 className="font-serif font-bold text-xl text-[#2D3436]">Welcome back to Kala Setu</h2>
                  <p className="text-xs text-[#636E72]">
                    Access your digital event passes, performer auditions, or organization hub
                  </p>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-semibold text-[#2D3436] mb-1.5">
                      Email Address or Mobile Number
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        required
                        value={loginIdentifier}
                        onChange={e => setLoginIdentifier(e.target.value)}
                        placeholder="e.g. yourname@gmail.com or 9841234567"
                        className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800 focus:outline-none focus:border-[#D35400]"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="font-semibold text-[#2D3436]">Password</label>
                      <button
                        type="button"
                        onClick={() => showToast('Password reset link sent to your contact!')}
                        className="text-[11px] font-semibold text-[#D35400] hover:underline cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={loginPassword}
                        onChange={e => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-10 py-2.5 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800 focus:outline-none focus:border-[#D35400]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-2.5 text-stone-400 hover:text-stone-600 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={e => setRememberMe(e.target.checked)}
                        className="w-4 h-4 accent-[#D35400] rounded"
                      />
                      <span className="text-xs text-[#636E72]">Remember my session</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#D35400] hover:bg-[#B94600] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Sign In to Account</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="pt-3 border-t border-[#E6E0D8] text-center text-xs text-[#636E72]">
                  <span>Don't have an account yet? </span>
                  <button
                    type="button"
                    onClick={() => setAuthMode('register')}
                    className="font-bold text-[#D35400] hover:underline cursor-pointer"
                  >
                    Register free
                  </button>
                </div>
              </form>
            )}

            {/* REGISTRATION FORM */}
            {authMode === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-6 max-w-2xl mx-auto">
                <div className="text-center space-y-1">
                  <h2 className="font-serif font-bold text-xl text-[#2D3436]">Join the Nepali Cultural Network</h2>
                  <p className="text-xs text-[#636E72]">
                    Choose how you want to participate and preserve our living traditions
                  </p>
                </div>

                {/* 1. Account Role Selection */}
                <div className="space-y-2">
                  <label className="block font-bold text-xs text-[#2D3436] uppercase tracking-wider">
                    1. Select Your Primary Role
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div
                      onClick={() => setRegRole('general')}
                      className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        regRole === 'general'
                          ? 'border-[#D35400] bg-amber-50/50'
                          : 'border-[#E6E0D8] bg-[#FAF7F2] hover:border-stone-300'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <User className="w-5 h-5 text-[#D35400]" />
                          {regRole === 'general' && <CheckCircle2 className="w-4 h-4 text-[#D35400]" />}
                        </div>
                        <h4 className="font-bold text-xs text-[#2D3436]">Cultural Explorer</h4>
                        <p className="text-[11px] text-[#636E72] leading-tight">
                          Attend performances, learn instruments, workshops, and volunteer.
                        </p>
                      </div>
                    </div>

                    <div
                      onClick={() => setRegRole('performer')}
                      className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        regRole === 'performer'
                          ? 'border-[#D35400] bg-amber-50/50'
                          : 'border-[#E6E0D8] bg-[#FAF7F2] hover:border-stone-300'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Music className="w-5 h-5 text-[#D35400]" />
                          {regRole === 'performer' && <CheckCircle2 className="w-4 h-4 text-[#D35400]" />}
                        </div>
                        <h4 className="font-bold text-xs text-[#2D3436]">Traditional Performer</h4>
                        <p className="text-[11px] text-[#636E72] leading-tight">
                          Apply to auditions, showcase repertoire, get casting & rehearsals.
                        </p>
                      </div>
                    </div>

                    <div
                      onClick={() => setRegRole('organizer')}
                      className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        regRole === 'organizer'
                          ? 'border-[#D35400] bg-amber-50/50'
                          : 'border-[#E6E0D8] bg-[#FAF7F2] hover:border-stone-300'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Building2 className="w-5 h-5 text-[#D35400]" />
                          {regRole === 'organizer' && <CheckCircle2 className="w-4 h-4 text-[#D35400]" />}
                        </div>
                        <h4 className="font-bold text-xs text-[#2D3436]">Heritage Organizer</h4>
                        <p className="text-[11px] text-[#636E72] leading-tight">
                          Publish cultural events, manage attendee passes, recruit artists.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Personal & Contact Details */}
                <div className="space-y-3 pt-2">
                  <label className="block font-bold text-xs text-[#2D3436] uppercase tracking-wider">
                    2. Personal & Location Information
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-[#2D3436] mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={regName}
                        onChange={e => setRegName(e.target.value)}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-[#2D3436] mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={e => setRegEmail(e.target.value)}
                        placeholder="e.g. name@example.com"
                        className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-[#2D3436] mb-1">Phone Number (+977)</label>
                      <input
                        type="text"
                        value={regPhone}
                        onChange={e => setRegPhone(e.target.value)}
                        placeholder="+977 98XXXXXXXX"
                        className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-[#2D3436] mb-1">Province in Nepal</label>
                      <select
                        value={regProvince}
                        onChange={e => setRegProvince(e.target.value)}
                        className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl font-medium text-stone-800"
                      >
                        {PROVINCES_OF_NEPAL.map(p => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-[#2D3436] mb-1">District / City</label>
                      <select
                        value={regDistrict}
                        onChange={e => setRegDistrict(e.target.value)}
                        className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl font-medium text-stone-800"
                      >
                        {POPULAR_DISTRICTS.map(d => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    {regRole === 'performer' && (
                      <div>
                        <label className="block font-semibold text-[#2D3436] mb-1">
                          Primary Instrument / Art Form
                        </label>
                        <input
                          type="text"
                          value={regDiscipline}
                          onChange={e => setRegDiscipline(e.target.value)}
                          placeholder="e.g. Sarangi, Madal, Charya Dance"
                          className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* 3. Cultural Interests */}
                <div className="space-y-2 pt-2">
                  <label className="block font-bold text-xs text-[#2D3436] uppercase tracking-wider">
                    3. Cultural Arts of Interest
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ACTIVITY_CATEGORIES.map(cat => {
                      const isSelected = regInterests.includes(cat);
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => toggleInterest(cat)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#D35400] text-white shadow-xs'
                              : 'bg-[#FAF7F2] text-[#636E72] hover:text-[#2D3436] border border-[#E6E0D8]'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Security & Passwords */}
                <div className="space-y-3 pt-2">
                  <label className="block font-bold text-xs text-[#2D3436] uppercase tracking-wider">
                    4. Security Password
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-[#2D3436] mb-1">Create Password</label>
                      <input
                        type="password"
                        value={regPassword}
                        onChange={e => setRegPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#2D3436] mb-1">Confirm Password</label>
                      <input
                        type="password"
                        value={regConfirmPassword}
                        onChange={e => setRegConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E6E0D8] rounded-xl text-stone-800"
                      />
                    </div>
                  </div>
                </div>

                {/* Terms agreement */}
                <div className="pt-2">
                  <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#636E72]">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={e => setAgreeTerms(e.target.checked)}
                      className="w-4 h-4 accent-[#D35400] rounded mt-0.5"
                    />
                    <span>
                      I pledge to respect authentic indigenous traditions, follow event protocols, and support the living heritage custodians of Nepal.
                    </span>
                  </label>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-[#E6E0D8]">
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="text-xs text-[#636E72] hover:text-[#2D3436] font-semibold cursor-pointer"
                  >
                    Already registered? Sign In
                  </button>

                  <button
                    type="submit"
                    className="px-8 py-3 bg-[#D35400] hover:bg-[#B94600] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>Create Free Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Back to Explore */}
        <div className="text-center">
          <button
            onClick={() => setCurrentView('discover')}
            className="text-xs font-semibold text-[#636E72] hover:text-[#2D3436] transition-colors cursor-pointer"
          >
            ← Return to Discover Homepage
          </button>
        </div>

      </div>
    </div>
  );
};
