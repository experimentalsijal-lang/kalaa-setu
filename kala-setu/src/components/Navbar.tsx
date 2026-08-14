import React, { useState } from 'react';
import {
  Compass,
  Search,
  Sparkles,
  BookOpen,
  MapPin,
  Bookmark,
  User,
  Bell,
  PlusCircle,
  Menu,
  X,
  CheckCircle2,
  ShieldCheck,
  Music,
  Users,
  ChevronDown,
  Layers,
  LogIn,
  LogOut,
  Settings
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { POPULAR_DISTRICTS } from '../data/mockData';

export const Navbar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    activeRole,
    setActiveRole,
    user,
    isAuthenticated,
    logout,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    filters,
    setFilters,
    setSelectedEventId,
    setActiveProfileTab
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const unreadNotifCount = notifications.filter(n => !n.isRead).length;

  const handleNavClick = (view: any) => {
    if (view === 'saved') {
      setActiveProfileTab('saved');
      setCurrentView('profile');
    } else {
      setCurrentView(view);
    }
    setIsMobileMenuOpen(false);
    setIsUserDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // NavItems contains only view routes (profile is exclusively accessed via top-right profile button)
  const navItems = [
    { id: 'discover', label: 'Discover', icon: Compass },
    { id: 'explore', label: 'Explore', icon: Search },
    { id: 'participate', label: 'Participate', icon: Sparkles, badge: '4 Ways' },
    { id: 'culture', label: 'Culture', icon: BookOpen },
    { id: 'map', label: 'Map', icon: MapPin },
    { id: 'saved', label: 'Saved', icon: Bookmark, count: user?.savedEventIds?.length || 0 }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E6E0D8] shadow-xs">
      {/* Top micro-bar: Tagline & Regional fast-switcher */}
      <div className="bg-[#2D3436] text-[#B2BEC3] text-xs py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#D35400] animate-pulse"></span>
            <span className="font-medium text-white text-[11px] tracking-wide">
              Discover <span className="opacity-40">→</span> Experience <span className="opacity-40">→</span> Learn <span className="opacity-40">→</span> Participate
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Location dropdown */}
            <div className="relative">
              <button
                id="location-picker-btn"
                onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                className="flex items-center gap-1.5 text-stone-300 hover:text-white transition-colors cursor-pointer py-0.5"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D35400]" />
                <span className="text-xs">{filters.district === 'All' ? 'All Nepal' : filters.district}</span>
                <ChevronDown className="w-3 h-3 opacity-70" />
              </button>

              {isLocationDropdownOpen && (
                <div className="absolute right-0 mt-1 w-48 bg-[#2D3436] border border-[#636E72]/40 rounded-xl shadow-xl py-1 z-50 text-xs">
                  <div className="px-3 py-1 font-semibold text-[#B2BEC3] border-b border-white/10 uppercase tracking-widest text-[10px]">
                    Select Region / District
                  </div>
                  <button
                    onClick={() => {
                      setFilters(prev => ({ ...prev, district: 'All', province: 'All' }));
                      setIsLocationDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-1.5 text-stone-200 hover:bg-white/10 flex items-center justify-between"
                  >
                    <span>All Nepal (Nationwide)</span>
                    {filters.district === 'All' && <CheckCircle2 className="w-3 h-3 text-[#D35400]" />}
                  </button>
                  {POPULAR_DISTRICTS.map(dist => (
                    <button
                      key={dist}
                      onClick={() => {
                        setFilters(prev => ({ ...prev, district: dist }));
                        setIsLocationDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-1.5 text-stone-200 hover:bg-white/10 flex items-center justify-between"
                    >
                      <span>{dist}</span>
                      {filters.district === dist && <CheckCircle2 className="w-3 h-3 text-[#D35400]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Role quick toggle */}
            <div className="flex items-center gap-1 bg-[#1e272e] px-2 py-0.5 rounded-full border border-white/10">
              <span className="text-[10px] uppercase tracking-widest text-[#B2BEC3]">Mode:</span>
              <button
                onClick={() => {
                  setActiveRole('general');
                  if (currentView === 'organizer') setCurrentView('discover');
                }}
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                  activeRole === 'general' ? 'bg-[#D35400] text-white shadow-xs' : 'text-stone-300 hover:text-white'
                }`}
              >
                Explorer
              </button>
              <button
                onClick={() => {
                  setActiveRole('performer');
                }}
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                  activeRole === 'performer' ? 'bg-[#D35400] text-white shadow-xs' : 'text-stone-300 hover:text-white'
                }`}
              >
                Performer
              </button>
              <button
                onClick={() => {
                  setActiveRole('organizer');
                  setCurrentView('organizer');
                }}
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                  activeRole === 'organizer' ? 'bg-[#D35400] text-white shadow-xs' : 'text-stone-300 hover:text-white'
                }`}
              >
                Organizer
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo matching Sleek Interface Theme */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('discover')}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-10 h-10 bg-[#D35400] rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-sm group-hover:scale-105 transition-transform font-serif">
              क
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-black tracking-tight leading-none text-[#2D3436]">
                  Kala <span className="text-[#D35400]">Setu</span>
                </span>
              </div>
              <span className="text-[11px] font-bold text-[#D35400] tracking-wider leading-tight">
                कला सेतु
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative flex items-center gap-1.5 py-1 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'font-semibold text-[#D35400] border-b-2 border-[#D35400] pb-1'
                      : 'text-[#636E72] hover:text-[#D35400]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#D35400]' : 'text-[#636E72]'}`} />
                  <span>{item.label}</span>

                  {item.badge && (
                    <span className="text-[9px] px-1.5 py-0.2 bg-[#F1EDE9] text-[#D35400] rounded-full font-bold uppercase tracking-wider">
                      {item.badge}
                    </span>
                  )}

                  {typeof item.count === 'number' && item.count > 0 && (
                    <span className="text-[10px] w-4 h-4 bg-[#D35400] text-white rounded-full flex items-center justify-center font-bold">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3">
            {/* Organizer Dashboard CTA button */}
            <button
              id="organizer-hub-btn"
              onClick={() => {
                setActiveRole('organizer');
                handleNavClick('organizer');
              }}
              className={`hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all shadow-xs cursor-pointer ${
                currentView === 'organizer'
                  ? 'bg-[#D35400] text-white'
                  : 'bg-white text-[#2D3436] border border-[#E6E0D8] hover:border-[#D35400] hover:text-[#D35400]'
              }`}
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#D35400]" />
              <span>Organizer Hub</span>
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                id="notifications-bell-btn"
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="relative p-2 rounded-lg text-[#636E72] hover:text-[#2D3436] hover:bg-[#F1EDE9] transition-colors cursor-pointer"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#D35400] text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                    {unreadNotifCount}
                  </span>
                )}
              </button>

              {/* Notifications Popover */}
              {isNotifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-[#E6E0D8] rounded-2xl shadow-xl z-50 overflow-hidden">
                  <div className="p-3.5 bg-[#2D3436] text-white flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-[#D35400]" />
                      <span className="font-bold text-xs uppercase tracking-wider">Cultural Updates</span>
                    </div>
                    {unreadNotifCount > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-[10px] font-bold text-[#D35400] uppercase tracking-wider hover:underline cursor-pointer"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-[#E6E0D8]/60">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-[#636E72]">No new notifications</div>
                    ) : (
                      notifications.map(notif => (
                        <div
                          key={notif.id}
                          onClick={() => {
                            markNotificationAsRead(notif.id);
                            if (notif.linkAction) {
                              if (notif.linkAction.id) {
                                setSelectedEventId(notif.linkAction.id);
                              }
                              handleNavClick(notif.linkAction.view);
                              setIsNotifOpen(false);
                            }
                          }}
                          className={`p-3.5 text-xs hover:bg-[#F8F5F2] transition-colors cursor-pointer ${
                            !notif.isRead ? 'bg-[#FDFCFB] font-medium' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[#2D3436] font-bold">{notif.title}</span>
                            <span className="text-[10px] text-[#B2BEC3] whitespace-nowrap">{notif.timestamp}</span>
                          </div>
                          <p className="text-[#636E72] text-[11px] mt-1 leading-relaxed">{notif.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Avatar & Single Profile Navigation / Auth Entry */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  id="profile-avatar-btn"
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1 bg-[#FAF7F2] hover:bg-[#F1EDE9] rounded-full border border-[#E6E0D8] hover:border-[#D35400] transition-all cursor-pointer shadow-2xs group"
                  title="My Cultural Profile"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-7 h-7 rounded-full object-cover border border-[#D35400]/40"
                  />
                  <div className="hidden md:flex flex-col text-left">
                    <span className="text-xs font-bold text-[#2D3436] leading-none group-hover:text-[#D35400] transition-colors truncate max-w-[100px]">
                      {user.name.split(' ')[0]}
                    </span>
                    <span className="text-[9px] text-[#636E72] capitalize font-medium">
                      {activeRole}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-[#636E72] group-hover:text-[#2D3436]" />
                </button>

                {/* User Dropdown Menu */}
                {isUserDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white border border-[#E6E0D8] rounded-2xl shadow-xl z-50 py-1 text-xs">
                    <div className="p-3 border-b border-[#E6E0D8]/60 bg-[#FAF7F2]">
                      <p className="font-bold text-[#2D3436] truncate">{user.name}</p>
                      <p className="text-[11px] text-[#636E72] truncate">{user.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-amber-100 text-amber-900 rounded font-bold text-[9px] uppercase tracking-wider">
                        Role: {activeRole}
                      </span>
                    </div>

                    <button
                      id="dropdown-profile-btn"
                      onClick={() => handleNavClick('profile')}
                      className="w-full text-left px-3.5 py-2 hover:bg-[#F8F5F2] flex items-center gap-2.5 text-[#2D3436] font-medium cursor-pointer"
                    >
                      <User className="w-4 h-4 text-[#D35400]" />
                      <span>My Cultural Profile</span>
                    </button>

                    <button
                      id="dropdown-saved-btn"
                      onClick={() => {
                        setActiveProfileTab('saved');
                        handleNavClick('profile');
                      }}
                      className="w-full text-left px-3.5 py-2 hover:bg-[#F8F5F2] flex items-center gap-2.5 text-[#2D3436] font-medium cursor-pointer"
                    >
                      <Bookmark className="w-4 h-4 text-[#D35400]" />
                      <span>Saved Events ({user.savedEventIds?.length || 0})</span>
                    </button>

                    <button
                      id="dropdown-settings-btn"
                      onClick={() => {
                        setActiveProfileTab('settings');
                        handleNavClick('profile');
                      }}
                      className="w-full text-left px-3.5 py-2 hover:bg-[#F8F5F2] flex items-center gap-2.5 text-[#2D3436] font-medium cursor-pointer"
                    >
                      <Settings className="w-4 h-4 text-[#636E72]" />
                      <span>Edit Profile & Alerts</span>
                    </button>

                    <div className="border-t border-[#E6E0D8]/60 my-1"></div>

                    <button
                      id="dropdown-switch-auth-btn"
                      onClick={() => handleNavClick('auth')}
                      className="w-full text-left px-3.5 py-2 hover:bg-[#F8F5F2] flex items-center gap-2.5 text-[#636E72] font-medium cursor-pointer"
                    >
                      <LogIn className="w-4 h-4 text-[#636E72]" />
                      <span>Switch Account / Sign In</span>
                    </button>

                    <button
                      id="dropdown-logout-btn"
                      onClick={() => {
                        logout();
                        setIsUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-2 hover:bg-rose-50 text-rose-700 flex items-center gap-2.5 font-semibold cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 text-rose-600" />
                      <span>Log Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                id="login-btn-header"
                onClick={() => handleNavClick('auth')}
                className="flex items-center gap-2 px-4 py-2 bg-[#D35400] hover:bg-[#B94600] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In (लगइन)</span>
              </button>
            )}

            {/* Mobile Hamburger toggle */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#2D3436] hover:bg-[#F1EDE9] transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-down Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E6E0D8] px-4 py-4 shadow-lg">
          {/* Mobile User Header */}
          {isAuthenticated ? (
            <div
              onClick={() => handleNavClick('profile')}
              className="p-3 bg-[#FAF7F2] rounded-2xl border border-[#E6E0D8] flex items-center gap-3 mb-3 cursor-pointer"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-xl object-cover border border-[#D35400]/40"
              />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-xs text-[#2D3436] truncate">{user.name}</p>
                <p className="text-[10px] text-[#636E72] truncate">{user.email}</p>
                <span className="text-[9px] font-bold text-[#D35400] uppercase tracking-wider">
                  View Profile & Passes →
                </span>
              </div>
            </div>
          ) : (
            <button
              onClick={() => handleNavClick('auth')}
              className="w-full mb-3 py-2.5 bg-[#D35400] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In / Create Account (लगइन / दर्ता)</span>
            </button>
          )}

          <div className="space-y-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold ${
                    isActive ? 'bg-[#F8F5F2] text-[#D35400] font-bold border border-[#E6E0D8]' : 'text-[#2D3436] hover:bg-[#F8F5F2]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-[#D35400]' : 'text-[#636E72]'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] px-2 py-0.5 bg-[#F1EDE9] text-[#D35400] rounded-full font-bold uppercase">
                      {item.badge}
                    </span>
                  )}
                  {typeof item.count === 'number' && item.count > 0 && (
                    <span className="text-xs w-5 h-5 bg-[#D35400] text-white rounded-full flex items-center justify-center font-bold">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-3 border-t border-[#E6E0D8] space-y-2">
              <button
                onClick={() => {
                  setActiveRole('organizer');
                  handleNavClick('organizer');
                }}
                className="w-full py-2.5 px-4 bg-[#2D3436] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-4 h-4 text-[#D35400]" />
                <span>Organizer Dashboard</span>
              </button>

              {isAuthenticated && (
                <button
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-2 px-4 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors text-center"
                >
                  Log Out of Session
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
