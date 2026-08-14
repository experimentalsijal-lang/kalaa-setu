import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  QrCode,
  Calendar,
  MapPin,
  Clock,
  Download,
  Share2,
  Copy,
  AlertTriangle,
  Send,
  User,
  Music,
  Heart,
  Sparkles,
  Ticket
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { CulturalActivity, EventRegistration, PerformerRequirement, VolunteerRequirement } from '../types';

export const Modals: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    modalTargetData,
    registerForEvent,
    applyForPerformerRole,
    applyForVolunteerRole,
    user,
    showToast
  } = useApp();

  // Registration Form State
  const [ticketCount, setTicketCount] = useState(1);
  const [attendeeName, setAttendeeName] = useState(user.name);
  const [attendeeEmail, setAttendeeEmail] = useState(user.email);
  const [attendeePhone, setAttendeePhone] = useState(user.phone);
  const [attendeeNotes, setAttendeeNotes] = useState('');
  const [registrationSuccessData, setRegistrationSuccessData] = useState<EventRegistration | null>(null);

  // Performer Application Form State
  const [selectedPerfRole, setSelectedPerfRole] = useState<PerformerRequirement | null>(null);
  const [perfDiscipline, setPerfDiscipline] = useState(user.performerProfile?.discipline || '');
  const [perfExpYears, setPerfExpYears] = useState(3);
  const [perfPortfolio, setPerfPortfolio] = useState(user.performerProfile?.mediaPortfolio[0]?.url || '');
  const [perfVideoUrl, setPerfVideoUrl] = useState('');
  const [perfCoverLetter, setPerfCoverLetter] = useState('');

  // Volunteer Application Form State
  const [selectedVolRole, setSelectedVolRole] = useState<VolunteerRequirement | null>(null);
  const [volAvailability, setVolAvailability] = useState('Full Event Duration');
  const [volMotivation, setVolMotivation] = useState('');

  // Report Form State
  const [reportReason, setReportReason] = useState('Inaccurate cultural details');
  const [reportDetails, setReportDetails] = useState('');

  // Share Copy state
  const [copied, setCopied] = useState(false);

  if (!activeModal) return null;

  const handleClose = () => {
    setActiveModal(null);
    setRegistrationSuccessData(null);
    setCopied(false);
  };

  const fireConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  // 1. REGISTRATION MODAL
  if (activeModal === 'register') {
    const activity: CulturalActivity = modalTargetData;
    if (!activity) return null;

    const totalPrice = activity.priceType === 'free' ? 0 : activity.priceAmountNPR * ticketCount;

    const handleConfirmRegistration = (e: React.FormEvent) => {
      e.preventDefault();
      const createdReg = registerForEvent({
        eventId: activity.id,
        eventTitle: activity.title,
        eventDate: `${activity.startDate} (${activity.startTime})`,
        eventVenue: `${activity.venue}, ${activity.district}`,
        eventImage: activity.coverImage,
        userId: user.id,
        userName: attendeeName,
        userEmail: attendeeEmail,
        userPhone: attendeePhone,
        participationType: activity.participationTypes?.includes('learn') ? 'learn' : 'attend',
        ticketCount,
        totalPaidNPR: totalPrice,
        notes: attendeeNotes
      });

      setRegistrationSuccessData(createdReg);
      fireConfetti();
    };

    return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-800 to-red-900 text-white p-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Ticket className="w-5 h-5 text-amber-300" />
              <div>
                <h3 className="font-serif font-bold text-lg">Event Registration</h3>
                <p className="text-xs text-amber-200 font-medium">{activity.title}</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Success Screen */}
          {registrationSuccessData ? (
            <div className="p-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h4 className="font-serif font-bold text-xl text-stone-900">Registration Confirmed!</h4>
                <p className="text-xs text-stone-600 mt-1">
                  You are ready to experience Nepali cultural heritage. Your digital pass has been generated.
                </p>
              </div>

              <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-left space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">Digital Pass Code:</span>
                  <span className="font-mono font-bold text-red-800">{registrationSuccessData.ticketCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">Event:</span>
                  <span className="font-bold text-stone-800">{registrationSuccessData.eventTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">Venue:</span>
                  <span className="text-stone-800">{registrationSuccessData.eventVenue}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">Tickets / Spots:</span>
                  <span className="font-bold text-stone-800">{registrationSuccessData.ticketCount}</span>
                </div>
                <div className="flex justify-between border-t border-stone-200 pt-2 font-bold">
                  <span className="text-stone-800">Total:</span>
                  <span className="text-stone-900">
                    {registrationSuccessData.totalPaidNPR === 0 ? 'Free' : `NPR ${registrationSuccessData.totalPaidNPR.toLocaleString()}`}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleClose}
                  className="flex-1 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-stone-800 transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Registration Form */
            <form onSubmit={handleConfirmRegistration} className="p-6 space-y-4 text-xs">
              <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3.5 flex items-start gap-3">
                <Calendar className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold text-stone-900">{activity.startDate} ({activity.startTime})</p>
                  <p className="text-stone-600">{activity.venue}, {activity.district}</p>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={attendeeName}
                  onChange={e => setAttendeeName(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={attendeeEmail}
                    onChange={e => setAttendeeEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={attendeePhone}
                    onChange={e => setAttendeePhone(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 items-center pt-2">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Number of Spots</label>
                  <select
                    value={ticketCount}
                    onChange={e => setTicketCount(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg font-bold"
                  >
                    {[1, 2, 3, 4, 5].map(n => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Person' : 'People'}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-right">
                  <p className="text-stone-500 font-medium">Total Cost</p>
                  <p className="font-serif font-extrabold text-base text-stone-900">
                    {totalPrice === 0 ? 'Free Entry' : `NPR ${totalPrice.toLocaleString()}`}
                  </p>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Special Requirements / Notes (Optional)</label>
                <textarea
                  rows={2}
                  value={attendeeNotes}
                  onChange={e => setAttendeeNotes(e.target.value)}
                  placeholder="e.g. Dietary preferences, beginner instrument learner, student ID status..."
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg focus:bg-white focus:outline-hidden"
                />
              </div>

              <div className="pt-3 border-t border-stone-200 flex gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 py-2.5 border border-stone-300 rounded-xl font-semibold text-stone-700 hover:bg-stone-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-2 py-2.5 bg-gradient-to-r from-red-800 to-amber-800 hover:from-red-900 hover:to-amber-900 text-white rounded-xl font-bold shadow-md transition-all cursor-pointer"
                >
                  Confirm & Generate Pass
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  // 2. PERFORMER APPLICATION MODAL
  if (activeModal === 'apply_performer') {
    const { activity, requirement }: { activity: CulturalActivity; requirement?: PerformerRequirement } = modalTargetData || {};
    if (!activity) return null;

    const availableRoles = activity.performerRequirements || [];
    const activeReq = selectedPerfRole || requirement || availableRoles[0];

    const handleSubmitApplication = (e: React.FormEvent) => {
      e.preventDefault();
      if (!activeReq) return;

      applyForPerformerRole({
        eventId: activity.id,
        eventTitle: activity.title,
        requirementId: activeReq.id,
        roleName: activeReq.roleName,
        applicantId: user.id,
        applicantName: user.name,
        applicantPhoto: user.avatar,
        discipline: perfDiscipline || activeReq.discipline,
        experienceYears: Number(perfExpYears),
        portfolioLink: perfPortfolio,
        sampleVideoUrl: perfVideoUrl,
        coverLetter: perfCoverLetter
      });

      fireConfetti();
      handleClose();
    };

    return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 w-full max-w-lg overflow-hidden">
          <div className="bg-stone-900 text-white p-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Music className="w-5 h-5 text-amber-400" />
              <div>
                <h3 className="font-serif font-bold text-lg">Performer Casting Application</h3>
                <p className="text-xs text-stone-400">{activity.title}</p>
              </div>
            </div>
            <button onClick={handleClose} className="p-1.5 rounded-full hover:bg-white/20 text-white/80">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmitApplication} className="p-6 space-y-4 text-xs">
            {/* Role select */}
            <div>
              <label className="block font-semibold text-stone-700 mb-1">Select Casting Role</label>
              <select
                value={activeReq?.id}
                onChange={e => {
                  const found = availableRoles.find(r => r.id === e.target.value);
                  if (found) setSelectedPerfRole(found);
                }}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg font-bold"
              >
                {availableRoles.map(role => (
                  <option key={role.id} value={role.id}>
                    {role.roleName} ({role.discipline}) — {role.compensation}
                  </option>
                ))}
              </select>
            </div>

            {activeReq && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-stone-800 space-y-1">
                <p className="font-bold text-red-900">Performer Honorarium / Compensation:</p>
                <p className="text-stone-700 font-semibold">{activeReq.compensation}</p>
                <p className="text-[11px] text-stone-600 mt-1">Deadline: {activeReq.applicationDeadline}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Your Cultural Discipline</label>
                <input
                  type="text"
                  required
                  value={perfDiscipline}
                  onChange={e => setPerfDiscipline(e.target.value)}
                  placeholder="e.g. Traditional Sarangi, Charya Dance"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Experience (Years)</label>
                <input
                  type="number"
                  min={1}
                  max={40}
                  required
                  value={perfExpYears}
                  onChange={e => setPerfExpYears(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Sample Audition Video or Audio Link</label>
              <input
                type="url"
                value={perfVideoUrl}
                onChange={e => setPerfVideoUrl(e.target.value)}
                placeholder="https://youtube.com/... or Google Drive link"
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Cover Note & Cultural Background</label>
              <textarea
                rows={3}
                required
                value={perfCoverLetter}
                onChange={e => setPerfCoverLetter(e.target.value)}
                placeholder="Describe your training guru/gharana, recent performances, and why you are excited to perform at this event..."
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg"
              />
            </div>

            <div className="pt-3 border-t border-stone-200 flex gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 py-2.5 border border-stone-300 rounded-xl font-semibold text-stone-700 hover:bg-stone-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-2 py-2.5 bg-amber-700 hover:bg-amber-800 text-white rounded-xl font-bold shadow-md cursor-pointer"
              >
                Submit Casting Application
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // 3. VOLUNTEER APPLICATION MODAL
  if (activeModal === 'apply_volunteer') {
    const { activity, requirement }: { activity: CulturalActivity; requirement?: VolunteerRequirement } = modalTargetData || {};
    if (!activity) return null;

    const availableRoles = activity.volunteerRequirements || [];
    const activeReq = selectedVolRole || requirement || availableRoles[0];

    const handleSubmitVolunteer = (e: React.FormEvent) => {
      e.preventDefault();
      if (!activeReq) return;

      applyForVolunteerRole({
        eventId: activity.id,
        eventTitle: activity.title,
        requirementId: activeReq.id,
        roleName: activeReq.roleName,
        applicantId: user.id,
        applicantName: user.name,
        applicantEmail: user.email,
        applicantPhone: user.phone,
        availability: volAvailability,
        motivation: volMotivation
      });

      fireConfetti();
      handleClose();
    };

    return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 w-full max-w-lg overflow-hidden">
          <div className="bg-teal-900 text-white p-5 flex items-center justify-between">
            <div>
              <h3 className="font-serif font-bold text-lg">Volunteer for Cultural Heritage</h3>
              <p className="text-xs text-teal-200">{activity.title}</p>
            </div>
            <button onClick={handleClose} className="p-1.5 rounded-full hover:bg-white/20 text-white/80">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmitVolunteer} className="p-6 space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-stone-700 mb-1">Volunteer Role</label>
              <select
                value={activeReq?.id}
                onChange={e => {
                  const found = availableRoles.find(r => r.id === e.target.value);
                  if (found) setSelectedVolRole(found);
                }}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg font-bold"
              >
                {availableRoles.map(role => (
                  <option key={role.id} value={role.id}>
                    {role.roleName} ({role.hoursPerDay})
                  </option>
                ))}
              </select>
            </div>

            {activeReq && (
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-3 text-stone-800 space-y-1">
                <p className="font-bold text-teal-900">Volunteer Perks & Support:</p>
                <ul className="list-disc list-inside text-stone-600 text-[11px] space-y-0.5">
                  {activeReq.perks.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Your Availability</label>
              <select
                value={volAvailability}
                onChange={e => setVolAvailability(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg font-medium"
              >
                <option value="Full Event Duration">Full Event Duration</option>
                <option value="Morning Shift Only">Morning Shift Only</option>
                <option value="Afternoon / Evening Shift">Afternoon / Evening Shift</option>
                <option value="Flexible On-Call Support">Flexible On-Call Support</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Why do you want to volunteer for this tradition?</label>
              <textarea
                rows={3}
                required
                value={volMotivation}
                onChange={e => setVolMotivation(e.target.value)}
                placeholder="Share your interest in heritage preservation, community hospitality, or language skills..."
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg"
              />
            </div>

            <div className="pt-3 border-t border-stone-200 flex gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 py-2.5 border border-stone-300 rounded-xl font-semibold text-stone-700 hover:bg-stone-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-2 py-2.5 bg-teal-800 hover:bg-teal-900 text-white rounded-xl font-bold shadow-md cursor-pointer"
              >
                Submit Volunteer Registration
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // 4. DIGITAL TICKET PASS MODAL
  if (activeModal === 'ticket_pass') {
    const reg: EventRegistration = modalTargetData;
    if (!reg) return null;

    return (
      <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-[#FAF7F2] rounded-3xl shadow-2xl border-2 border-amber-300/60 w-full max-w-md overflow-hidden relative">
          {/* Top traditional Header */}
          <div className="bg-stone-900 text-white p-5 text-center relative">
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/20 text-white/80"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 text-[11px] font-bold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Sanskriti Pass</span>
            </div>
            <h3 className="font-serif font-bold text-xl text-stone-100">{reg.eventTitle}</h3>
            <p className="text-xs text-stone-400 mt-1">{reg.eventVenue}</p>
          </div>

          {/* Ticket Body with cutout punch hole */}
          <div className="p-6 space-y-5 text-center text-xs relative">
            {/* QR Code box */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200 inline-block mx-auto">
              <div className="w-36 h-36 bg-stone-900 rounded-xl flex flex-col items-center justify-center text-white p-2">
                <QrCode className="w-24 h-24 text-amber-400" />
                <span className="font-mono text-[9px] text-stone-300 mt-1 tracking-wider">{reg.ticketCode}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-stone-500 font-semibold uppercase tracking-wider text-[10px]">Pass Holder</p>
              <p className="font-serif font-bold text-lg text-stone-900">{reg.userName}</p>
              <p className="text-stone-600 font-medium">{reg.userEmail}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 py-3 border-y border-dashed border-stone-300 text-left">
              <div>
                <span className="text-stone-400 block text-[10px]">DATE & TIME</span>
                <span className="font-bold text-stone-800 text-xs">{reg.eventDate}</span>
              </div>
              <div className="text-right">
                <span className="text-stone-400 block text-[10px]">PASS TYPE</span>
                <span className="font-bold text-red-800 text-xs uppercase">{reg.participationType}</span>
              </div>
            </div>

            <p className="text-[11px] text-stone-500 italic">
              Please present this QR pass at the venue entrance. Shoes/leather items policy varies by sacred courtyard.
            </p>

            <button
              onClick={() => {
                showToast('Pass saved to your device');
                handleClose();
              }}
              className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Download Digital Pass</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 5. VERIFICATION TRUST INFO MODAL
  if (activeModal === 'verification_info') {
    return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 w-full max-w-lg p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-200">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-amber-600" />
              <h3 className="font-serif font-bold text-lg text-stone-900">Sanskriti Trust & Verification System</h3>
            </div>
            <button onClick={handleClose} className="p-1 rounded-lg text-stone-400 hover:text-stone-700">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-3 text-xs text-stone-700 leading-relaxed">
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-amber-900">
                <ShieldCheck className="w-4 h-4 text-amber-700" />
                <span>Verified Organizer</span>
              </div>
              <p className="text-stone-600">
                Awarded to registered cultural trusts, guthi bodies, academic institutions, and vetted community organizers after identity and event venue authorization check.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-900">
                <Sparkles className="w-4 h-4 text-emerald-700" />
                <span>Verified Cultural Practitioner</span>
              </div>
              <p className="text-stone-600">
                Recognizes recognized folk masters, classical gurus, and practicing artists with verified lineage, portfolio, or institutional affiliation.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-blue-900">
                <CheckCircle2 className="w-4 h-4 text-blue-700" />
                <span>Community Organization</span>
              </div>
              <p className="text-stone-600">
                Designates indigenous grassroots groups, youth heritage clubs, and neighborhood cultural societies.
              </p>
            </div>

            <p className="text-[11px] text-stone-500 bg-stone-100 p-2.5 rounded-lg">
              <strong>Notice:</strong> Verification indicates organization identity vetting and authenticity checks. Sanskriti promotes safe, respectful, and transparent cultural learning.
            </p>
          </div>

          <button
            onClick={handleClose}
            className="w-full py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-stone-800"
          >
            I Understand
          </button>
        </div>
      </div>
    );
  }

  // 6. SHARE MODAL
  if (activeModal === 'share') {
    const activity: CulturalActivity = modalTargetData;
    const shareUrl = `https://sanskriti.nepal/activity/${activity?.id || 'discover'}`;

    const handleCopy = () => {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      showToast('Link copied to clipboard!');
      setTimeout(() => setCopied(false), 3000);
    };

    return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 w-full max-w-sm p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-base text-stone-900">Share Cultural Opportunity</h3>
            <button onClick={handleClose} className="p-1 text-stone-400 hover:text-stone-700">
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-stone-600">
            Share <strong>{activity?.title}</strong> with friends, family, and cultural groups.
          </p>

          <div className="flex items-center gap-2 bg-stone-100 p-2 rounded-xl border border-stone-200">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="w-full bg-transparent text-xs text-stone-700 font-mono focus:outline-hidden"
            />
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 bg-stone-900 text-white text-xs font-bold rounded-lg flex items-center gap-1 hover:bg-stone-800 cursor-pointer shrink-0"
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 7. REPORT MODAL
  if (activeModal === 'report') {
    const activity: CulturalActivity = modalTargetData;

    const handleSubmitReport = (e: React.FormEvent) => {
      e.preventDefault();
      showToast('Report submitted for cultural moderation review');
      handleClose();
    };

    return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 w-full max-w-md p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-serif font-bold text-base text-stone-900">Report Cultural Listing</h3>
            </div>
            <button onClick={handleClose} className="p-1 text-stone-400 hover:text-stone-700">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmitReport} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-stone-700 mb-1">Reason for Report</label>
              <select
                value={reportReason}
                onChange={e => setReportReason(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg"
              >
                <option value="Inaccurate cultural or historical claim">Inaccurate cultural or historical claim</option>
                <option value="Misleading venue or pricing">Misleading venue or pricing</option>
                <option value="Safety or etiquette violation">Safety or etiquette violation</option>
                <option value="Impersonating organization or practitioner">Impersonating organization or practitioner</option>
                <option value="Spam or duplicate listing">Spam or duplicate listing</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Provide details for moderation desk</label>
              <textarea
                rows={3}
                required
                value={reportDetails}
                onChange={e => setReportDetails(e.target.value)}
                placeholder="Explain the issue clearly..."
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 py-2 border border-stone-300 rounded-xl font-semibold text-stone-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2 bg-red-700 text-white rounded-xl font-bold hover:bg-red-800"
              >
                Submit Report
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return null;
};
