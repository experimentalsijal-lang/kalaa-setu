import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';
import { DiscoverView } from './views/DiscoverView';
import { ExploreView } from './views/ExploreView';
import { ParticipateView } from './views/ParticipateView';
import { CultureView } from './views/CultureView';
import { CultureDetailView } from './views/CultureDetailView';
import { EventDetailView } from './views/EventDetailView';
import { OrganizerDashboardView } from './views/OrganizerDashboardView';
import { ProfileView } from './views/ProfileView';
import { CulturalMapView } from './views/CulturalMapView';
import { AuthView } from './views/AuthView';
import { CheckCircle2 } from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentView, toastMessage, activities } = useApp();

  const renderView = () => {
    switch (currentView) {
      case 'discover':
        return <DiscoverView />;
      case 'explore':
        return <ExploreView />;
      case 'participate':
        return <ParticipateView />;
      case 'culture':
        return <CultureView />;
      case 'heritage-detail':
        return <CultureDetailView />;
      case 'event-detail':
        return <EventDetailView />;
      case 'organizer':
        return <OrganizerDashboardView />;
      case 'map':
        return <CulturalMapView activities={activities} />;
      case 'saved':
      case 'profile':
        return <ProfileView />;
      case 'login':
      case 'auth':
        return <AuthView />;
      default:
        return <DiscoverView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-stone-800 selection:bg-amber-200 selection:text-amber-950 font-sans">
      {/* Top Navigation */}
      <Navbar />

      {/* Main View Display */}
      <main className="flex-1">
        {renderView()}
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Modals: Registration, Performer Audition, Volunteer, QR Pass, Share, Report */}
      <Modals />

      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="bg-stone-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-stone-700 flex items-center gap-3 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
