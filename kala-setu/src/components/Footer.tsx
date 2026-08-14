import React from 'react';
import { Sparkles, ShieldCheck, Heart, MapPin, Compass, BookOpen, Music, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { setCurrentView, setParticipateActiveTab, setFilters } = useApp();

  return (
    <footer className="bg-[#2D3436] text-[#B2BEC3] border-t border-[#3E4749] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1: Brand & Philosophy */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#D35400] text-white flex items-center justify-center font-bold text-xl shadow-md font-serif">
                क
              </div>
              <div>
                <span className="font-extrabold text-xl text-white tracking-wide block">
                  Kala Setu
                </span>
                <span className="text-[11px] text-[#D35400] font-bold tracking-wider block">
                  कला सेतु — नेपाली सांस्कृतिक मञ्च
                </span>
              </div>
            </div>

            <p className="text-xs text-[#B2BEC3] leading-relaxed max-w-sm">
              Kala Setu (कला सेतु) is a dedicated digital cultural opportunity platform for discovering, learning, performing, and preserving the living intangible heritage of Nepal.
            </p>

            <div className="p-3.5 rounded-2xl bg-black/25 border border-white/10 text-[11px] text-[#B2BEC3] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-white uppercase tracking-wider text-[10px]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D32]" />
                <span>Verified Cultural Stewardship</span>
              </div>
              <p className="text-[#B2BEC3] leading-relaxed text-xs">
                Co-created with traditional guthis, master practitioners, and cultural heritage trusts across Nepal.
              </p>
            </div>
          </div>

          {/* Col 2: Discover & Participate */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest">
              Participate
            </h4>
            <ul className="space-y-2.5 text-xs text-[#B2BEC3]">
              <li>
                <button
                  onClick={() => {
                    setParticipateActiveTab('attend');
                    setCurrentView('participate');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Attend Jatras & Festivals
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setParticipateActiveTab('learn');
                    setCurrentView('participate');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Join Cultural Workshops
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setParticipateActiveTab('perform');
                    setCurrentView('participate');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Performer Casting Calls
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setParticipateActiveTab('volunteer');
                    setCurrentView('participate');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Heritage Volunteering
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Cultural Knowledge */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest">
              Living Heritage
            </h4>
            <ul className="space-y-2.5 text-xs text-[#B2BEC3]">
              <li>
                <button
                  onClick={() => {
                    setCurrentView('culture');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Charya Nritya (Sacred Dance)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentView('culture');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Sarangi & Gandharva Traditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentView('culture');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Mithila & Madhesh Folk Arts
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentView('culture');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Dhime & Newar Percussion
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Organizers & Trust */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest">
              Organizers & Trusts
            </h4>
            <ul className="space-y-2.5 text-xs text-[#B2BEC3]">
              <li>
                <button
                  onClick={() => {
                    setCurrentView('organizer');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Organizer Dashboard
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentView('organizer');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Publish Cultural Workshop
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentView('organizer');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Post Audition / Casting Call
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentView('profile');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Performer Verification
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B2BEC3]">
          <p>© {new Date().getFullYear()} Kala Setu (कला सेतु) — Living Culture of Nepal.</p>
          <div className="flex items-center gap-4 text-[11px] uppercase tracking-wider font-semibold">
            <span>Discover • Experience • Learn • Participate</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
