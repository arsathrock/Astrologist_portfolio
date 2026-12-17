import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ImagePlus,
  RotateCcw,
  Sparkles,
  Upload,
  User,
  X,
} from 'lucide-react';
import {
  AS_SEEN_ON_NAMES,
  BOOKS,
  CELEBRITY_MOMENTS,
  MEDIA_SPOTLIGHT_NAMES,
  PODCASTS,
  SERVICES,
} from '../data/defaultData';
import type {
  BookItem,
  BookingRecord,
  ClientAssets,
  ServiceItem,
  SiteProfile,
} from '../types/portfolio';

// Helper to read & compress uploaded image cleanly for localStorage persistence
export function readImageFileAsDataUrl(file: File, maxDimension = 1200): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const isPng = file.type === 'image/png' || file.type === 'image/webp';
        resolve(canvas.toDataURL(isPng ? 'image/png' : 'image/jpeg', 0.86));
      };
      img.onerror = () => resolve(reader.result as string);
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

/* ============================================================================
   1. CONSULTATION & SERVICE BOOKING MODAL
============================================================================ */
interface BookingModalProps {
  open: boolean;
  initialService: ServiceItem | null;
  profile: SiteProfile;
  onClose: () => void;
  onConfirmBooking: (record: BookingRecord) => void;
}

const TIME_SLOTS = [
  '10:30 AM IST',
  '12:00 PM IST',
  '04:00 PM IST',
  '06:30 PM IST',
  '08:00 PM IST',
];

export function BookingModal({
  open,
  initialService,
  profile,
  onClose,
  onConfirmBooking,
}: BookingModalProps) {
  const defaultService = initialService ?? SERVICES[0];
  const [selectedServiceId, setSelectedServiceId] = useState(defaultService.id);
  const [mode, setMode] = useState<'Video Call' | 'Voice Call' | 'In-Person'>('Video Call');
  const [date, setDate] = useState('2026-12-18');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);

  React.useEffect(() => {
    if (open) {
      setSelectedServiceId((initialService ?? SERVICES[0]).id);
      setConfirmed(null);
      setError('');
    }
  }, [open, initialService]);

  if (!open) return null;

  const activeService =
    SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s()-]{8,18}$/.test(phone.trim())) {
      setError('Please enter a valid WhatsApp or mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address for your session link.');
      return;
    }

    const record: BookingRecord = {
      id: `AST-${Math.floor(100000 + Math.random() * 900000)}`,
      serviceTitle: activeService.title,
      category: activeService.category,
      mode,
      date,
      timeSlot,
      clientName: clientName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      birthDate: birthDate || 'To be shared on call',
      birthTime: birthTime || 'Approximate / Prashna',
      birthPlace: birthPlace || 'India',
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    onConfirmBooking(record);
    setConfirmed(record);
    setError('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book consultation"
      className="fixed inset-0 z-50 bg-[#241816]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[620px] rounded-[22px] bg-[#FDF9F5] border border-[#DEC4A4] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#6A1B29] text-white px-6 py-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#E5C391]">
              {profile.brandName} Consultation Desk
            </p>
            <h3 className="mt-0.5 font-serif text-2xl font-bold">
              {confirmed ? 'Session Reserved' : 'Reserve Your Consultation'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmed ? (
          <div className="p-6 sm:p-8 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="mt-4 font-serif text-2xl font-bold text-[#241816]">
              Thank you, {confirmed.clientName}
            </h4>
            <p className="mt-1.5 text-sm text-[#6C5D58]">
              Your request is confirmed. Your private joining link will be sent to{' '}
              <span className="font-semibold text-[#241816]">{confirmed.email}</span> and{' '}
              <span className="font-semibold text-[#241816]">{confirmed.phone}</span>.
            </p>

            <div className="mt-6 rounded-2xl bg-white border border-[#E8DACC] p-5 text-left text-sm space-y-2.5">
              <div className="flex justify-between gap-4">
                <span className="text-[#6C5D58]">Reference ID</span>
                <span className="font-bold text-[#6A1B29] tabular-nums">{confirmed.id}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#6C5D58]">Service</span>
                <span className="font-semibold text-[#241816] text-right">
                  {confirmed.serviceTitle}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#6C5D58]">Mode &amp; Schedule</span>
                <span className="font-semibold text-[#241816] tabular-nums text-right">
                  {confirmed.mode} · {confirmed.date} ({confirmed.timeSlot})
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#6C5D58]">Type</span>
                <span className="font-bold text-[#241816]">
                  {activeService.durationOrFormat}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full py-3 rounded-full bg-[#6A1B29] hover:bg-[#4E121D] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Return to Portfolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[78vh] overflow-y-auto">
            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-800">
                {error}
              </div>
            )}

            {/* Service Picker */}
            <div>
              <label className="block text-xs font-bold text-[#6C5D58] uppercase tracking-wider mb-1.5">
                Select Service
              </label>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full rounded-xl bg-white border border-[#DEC4A4] px-3.5 py-2.5 text-sm font-semibold text-[#241816] focus:outline-none focus:border-[#6A1B29]"
              >
                {SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {svc.category} — {svc.title} ({svc.price})
                  </option>
                ))}
              </select>
            </div>

            {/* Mode & Schedule Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#6C5D58] uppercase tracking-wider mb-1.5">
                  Session Mode
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['Video Call', 'Voice Call', 'In-Person'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        mode === m
                          ? 'bg-[#6A1B29] text-white border-[#6A1B29]'
                          : 'bg-white text-[#241816] border-[#DEC4A4] hover:border-[#6A1B29]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6C5D58] uppercase tracking-wider mb-1.5">
                  Preferred Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#6A1B29] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#DEC4A4] pl-9 pr-3 py-2 text-sm text-[#241816] focus:outline-none focus:border-[#6A1B29]"
                  />
                </div>
              </div>
            </div>

            {/* Time Slots */}
            <div>
              <label className="block text-xs font-bold text-[#6C5D58] uppercase tracking-wider mb-1.5">
                Available Time Slot
              </label>
              <div className="flex flex-wrap gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      timeSlot === slot
                        ? 'bg-[#A66E2E] text-white border-[#A66E2E]'
                        : 'bg-white text-[#241816] border-[#DEC4A4] hover:border-[#A66E2E]'
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#57534E] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Karthik Sundaram"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3.5 py-2.5 text-sm text-[#1E120C] focus:outline-none focus:border-[#9E1B1B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#57534E] mb-1">
                  WhatsApp / Phone *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98XXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3.5 py-2.5 text-sm text-[#1E120C] focus:outline-none focus:border-[#9E1B1B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#57534E] mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3.5 py-2.5 text-sm text-[#1E120C] focus:outline-none focus:border-[#9E1B1B]"
              />
            </div>

            {/* Optional Kundli Birth Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#57534E] mb-1">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3 py-2 text-xs text-[#1E120C] focus:outline-none focus:border-[#9E1B1B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#57534E] mb-1">
                  Time of Birth
                </label>
                <input
                  type="time"
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3 py-2 text-xs text-[#1E120C] focus:outline-none focus:border-[#9E1B1B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#57534E] mb-1">
                  Birth City
                </label>
                <input
                  type="text"
                  placeholder="e.g. Coimbatore"
                  value={birthPlace}
                  onChange={(e) => setBirthPlace(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3 py-2 text-xs text-[#1E120C] focus:outline-none focus:border-[#9E1B1B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#57534E] mb-1">
                Primary Question or Focus Area
              </label>
              <textarea
                rows={2}
                placeholder="Nakshatra analysis, marriage Porutham, Navaratna gemstone, temple remedies..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3.5 py-2 text-sm text-[#1E120C] focus:outline-none focus:border-[#9E1B1B]"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#E8DACC]">
              <div>
                <span className="block text-[11px] text-[#6C5D58]">Selected Format</span>
                <span className="text-base font-extrabold text-[#6A1B29]">
                  {activeService.durationOrFormat}
                </span>
              </div>
              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-[#6A1B29] hover:bg-[#4E121D] text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
              >
                Confirm Appointment
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   2. CUSTOMER LOGIN & MY SESSIONS MODAL
============================================================================ */
interface CustomerLoginModalProps {
  open: boolean;
  loggedInUser: string | null;
  bookings: BookingRecord[];
  onClose: () => void;
  onLogin: (name: string) => void;
  onLogout: () => void;
  onBookNew: () => void;
}

export function CustomerLoginModal({
  open,
  loggedInUser,
  bookings,
  onClose,
  onLogin,
  onLogout,
  onBookNew,
}: CustomerLoginModalProps) {
  const [nameInput, setNameInput] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || contactInput.trim().length < 5) {
      setError('Please enter your name and mobile number or email.');
      return;
    }
    onLogin(nameInput.trim());
    setError('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Customer login portal"
      className="fixed inset-0 z-50 bg-[#241816]/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[460px] rounded-[22px] bg-[#FDF9F5] border border-[#DEC4A4] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#6A1B29] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#A66E2E] flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-bold leading-tight">
                {loggedInUser ? `Namaste, ${loggedInUser}` : 'Customer Portal'}
              </h3>
              <p className="text-xs text-white/80">
                Access booked sessions, Kundli PDFs &amp; rescheduling
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customer login"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {loggedInUser ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                  Your Recent Bookings ({bookings.length})
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  className="text-xs font-semibold text-[#9E1B1B] hover:underline cursor-pointer"
                >
                  Sign Out
                </button>
              </div>

              {bookings.length === 0 ? (
                <div className="rounded-xl bg-white border border-[#EFE2D3] p-5 text-center">
                  <p className="text-sm text-[#57534E]">
                    You have not reserved a session yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookNew();
                    }}
                    className="mt-3 px-5 py-2 rounded-full bg-[#F97316] text-white text-xs font-bold cursor-pointer"
                  >
                    Book First Consultation
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[260px] overflow-y-auto">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-xl bg-white border border-[#EFE2D3] p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between font-bold text-[#1E120C]">
                        <span>{b.serviceTitle}</span>
                        <span className="text-[#9E1B1B] tabular-nums">{b.id}</span>
                      </div>
                      <p className="mt-1 text-[#57534E]">
                        {b.mode} · {b.date} at {b.timeSlot}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSignIn} className="space-y-4">
              {error && (
                <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}
              <div>
                <label className="block text-xs font-semibold text-[#57534E] mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3.5 py-2.5 text-sm text-[#1E120C] focus:outline-none focus:border-[#9E1B1B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#57534E] mb-1">
                  Mobile Number or Email
                </label>
                <input
                  type="text"
                  placeholder="+91 98XXX XXXXX or email"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3.5 py-2.5 text-sm text-[#1E120C] focus:outline-none focus:border-[#9E1B1B]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#D1A832] hover:bg-[#B89021] text-[#1E120C] font-bold text-sm transition-colors cursor-pointer"
              >
                Continue to Client Portal
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   3. QUICK QUERY ASSISTANT DRAWER ("Kaise ho? Main tumhari madad kar sakta hoon!")
============================================================================ */
interface QuickQueryDrawerProps {
  open: boolean;
  profile: SiteProfile;
  portraitSrc: string;
  onClose: () => void;
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

const QUICK_TOPICS = [
  {
    label: 'Horoscope & Marriage Porutham',
    reply:
      'Sirumugai Sreepathi provides accurate Nakshatra-based horoscope reading, birth chart analysis, and traditional marriage matching (Porutham) explained in clear, practical terms.',
    recommendedService: 'Horoscope Consultation',
  },
  {
    label: 'Navaratna Gemstone Selection',
    reply:
      'Recognized as Navaratna Jothidar, he evaluates your planetary strength carefully to recommend the exact suitable gemstone or Navaratna combination for your horoscope.',
    recommendedService: 'Gemstone Consultation',
  },
  {
    label: 'Temple Remedies & Pariharam',
    reply:
      'Receive positive, temple-oriented spiritual remedies including suitable temple recommendations, Pariharam guidance, and charity (Dhaanam) suggestions.',
    recommendedService: 'Spiritual Guidance',
  },
  {
    label: 'Traditional Lifetime Horoscope Book',
    reply:
      'Commission a Complete Lifetime Horoscope written traditionally by hand in a dedicated large register/book for long-term family reference.',
    recommendedService: 'Traditional Horoscope Writing',
  },
];

export function QuickQueryDrawer({
  open,
  profile,
  portraitSrc,
  onClose,
  onSelectServiceForBooking,
}: QuickQueryDrawerProps) {
  const [selectedTopicIdx, setSelectedTopicIdx] = useState<number | null>(null);

  if (!open) return null;

  const activeTopic =
    selectedTopicIdx !== null ? QUICK_TOPICS[selectedTopicIdx] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Consultation Query Assistant"
      className="fixed inset-0 z-50 bg-black/45 flex items-end sm:items-center justify-end p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[390px] rounded-[22px] bg-[#FDF9F5] border border-[#DEC4A4] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Maroon Header */}
        <div className="bg-gradient-to-r from-[#4E121D] to-[#6A1B29] text-white p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={portraitSrc}
              alt={profile.brandName}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-full object-cover object-top border-2 border-[#D9AE73]"
            />
            <div>
              <p className="font-serif text-base font-bold leading-tight">
                {profile.platformName} Desk
              </p>
              <p className="text-[11.5px] text-white/80">
                Guided by {profile.brandName}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assistant"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Conversation Body */}
        <div className="p-5 space-y-4 max-h-[65vh] overflow-y-auto">
          <div className="rounded-2xl rounded-tl-xs bg-white border border-[#E8DACC] p-4 shadow-xs">
            <p className="text-[14px] font-bold text-[#241816]">
              Vanakkam! How can {profile.brandName}&apos;s desk help you today?
            </p>
            <p className="mt-1 text-[13px] text-[#6C5D58]">
              Choose what you need clarity on today and we will guide you to the right consultation:
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {QUICK_TOPICS.map((topic, idx) => (
              <button
                key={topic.label}
                type="button"
                onClick={() => setSelectedTopicIdx(idx)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedTopicIdx === idx
                    ? 'bg-[#6A1B29] text-white border-[#6A1B29]'
                    : 'bg-white text-[#241816] border-[#DEC4A4] hover:border-[#6A1B29]'
                }`}
              >
                {topic.label}
              </button>
            ))}
          </div>

          {activeTopic && (
            <div className="rounded-2xl bg-[#F4ECE2] border border-[#DEC4A4] p-4 space-y-3">
              <p className="text-[13.5px] leading-relaxed text-[#241816]">
                {activeTopic.reply}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectServiceForBooking(activeTopic.recommendedService);
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#6A1B29] hover:bg-[#4E121D] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span>Book {activeTopic.recommendedService}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   4. BOOK ORDER PREVIEW MODAL
============================================================================ */
export function BookOrderModal({
  book,
  profile,
  onClose,
  onBookConsultation,
}: {
  book: BookItem | null;
  profile: SiteProfile;
  onClose: () => void;
  onBookConsultation?: (serviceTitle?: string) => void;
}) {
  const [ordered, setOrdered] = useState(false);

  React.useEffect(() => {
    setOrdered(false);
  }, [book]);

  if (!book) return null;

  const matchedServiceTitle =
    book.id === 'sig-1'
      ? 'Traditional Horoscope Writing'
      : book.id === 'sig-2'
      ? 'Gemstone Consultation'
      : 'Spiritual Guidance';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Enquire about ${book.title}`}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] rounded-[22px] bg-white border border-[#E8DACC] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#6A1B29] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#E5C391]">
              {book.eyebrow}
            </p>
            <h3 className="mt-0.5 font-serif text-xl font-bold">{book.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close offering modal"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm leading-relaxed text-[#6C5D58]">{book.synopsis}</p>

          <div className="rounded-xl bg-[#FDF9F5] border border-[#E8DACC] p-4 flex items-center justify-between text-sm">
            <div>
              <span className="block text-xs text-[#6C5D58]">Guided By</span>
              <span className="font-bold text-[#241816]">{profile.brandName}</span>
            </div>
            <div className="text-right">
              <span className="block text-xs text-[#6C5D58]">Format</span>
              <span className="text-base font-extrabold text-[#6A1B29]">
                {book.mrp}
              </span>
            </div>
          </div>

          {ordered ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-center text-sm text-emerald-900 font-semibold">
              Your enquiry has been noted! Our consultation desk will connect with you shortly with details.
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (onBookConsultation) {
                    onClose();
                    onBookConsultation(matchedServiceTitle);
                  } else {
                    setOrdered(true);
                  }
                }}
                className="flex-1 py-2.5 px-4 rounded-full bg-[#6A1B29] hover:bg-[#4E121D] text-white text-sm font-bold cursor-pointer"
              >
                Book Consultation
              </button>
              <button
                type="button"
                onClick={() => setOrdered(true)}
                className="flex-1 py-2.5 px-4 rounded-full border border-[#6A1B29] text-[#6A1B29] hover:bg-[#F4ECE2] text-center text-sm font-bold transition-colors cursor-pointer"
              >
                Request Callback
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   5. CLIENT PHOTO UPLOAD & BRAND EDITOR STUDIO (SECTION 3 MAPPING CHECKLIST)
============================================================================ */
interface ClientAssetStudioProps {
  open: boolean;
  editMode: boolean;
  profile: SiteProfile;
  assets: ClientAssets;
  onClose: () => void;
  onToggleEditMode: () => void;
  onUpdateProfile: (next: SiteProfile) => void;
  onUploadSingleSlot: (
    slot: 'brand_logo' | 'hero_cutout_portrait' | 'about_mandala_portrait' | 'award_photo',
    dataUrl: string
  ) => void;
  onUploadIndexedSlot: (
    slot:
      | 'media_logos'
      | 'as_seen_on_logos'
      | 'celebrity_gallery'
      | 'book_covers'
      | 'podcast_thumbnails',
    index: number,
    dataUrl: string
  ) => void;
  onResetAll: () => void;
}

function SlotUploadRow({
  label,
  hint,
  previewSrc,
  onFileSelected,
}: {
  label: string;
  hint: string;
  previewSrc: string | null;
  onFileSelected: (file: File) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-white border border-[#EFE2D3] p-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-11 h-11 rounded-lg bg-[#FDF8F2] border border-[#E7D4C0] overflow-hidden flex items-center justify-center shrink-0">
          {previewSrc ? (
            <img
              src={previewSrc}
              alt={label}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <ImagePlus className="w-4 h-4 text-[#A3540B]" />
          )}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#1E120C] truncate">{label}</p>
          <p className="text-[11px] text-[#78716C] truncate">{hint}</p>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFileSelected(f);
          e.target.value = '';
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FDF8F2] hover:bg-[#9E1B1B] hover:text-white text-[#9E1B1B] border border-[#E7D4C0] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Upload className="w-3.5 h-3.5" />
        Upload
      </button>
    </div>
  );
}

export function ClientAssetStudio({
  open,
  editMode,
  profile,
  assets,
  onClose,
  onToggleEditMode,
  onUpdateProfile,
  onUploadSingleSlot,
  onUploadIndexedSlot,
  onResetAll,
}: ClientAssetStudioProps) {
  const [activeTab, setActiveTab] = useState<'brand' | 'portraits' | 'galleries'>('portraits');

  if (!open) return null;

  const handleSingle = async (
    slot: 'brand_logo' | 'hero_cutout_portrait' | 'about_mandala_portrait' | 'award_photo',
    file: File
  ) => {
    const dataUrl = await readImageFileAsDataUrl(file);
    onUploadSingleSlot(slot, dataUrl);
  };

  const handleIndexed = async (
    slot:
      | 'media_logos'
      | 'as_seen_on_logos'
      | 'celebrity_gallery'
      | 'book_covers'
      | 'podcast_thumbnails',
    idx: number,
    file: File
  ) => {
    const dataUrl = await readImageFileAsDataUrl(file);
    onUploadIndexedSlot(slot, idx, dataUrl);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Client Photo Upload and Brand Customization Studio"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] h-full bg-[#FDF8F2] border-l border-[#EBC598] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Studio Bar */}
        <div className="bg-[#1E120C] text-white px-5 py-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#F5C663]">
              Client Asset Replacement Studio
            </p>
            <h3 className="font-serif text-xl font-bold">
              Customize Brand &amp; Photos
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close asset studio"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Edit Mode On-Page Overlay Switch + Tabs */}
        <div className="px-5 pt-4 pb-3 border-b border-[#EFE2D3] space-y-3 bg-white">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#1E120C]">On-Page Photo Badges</p>
              <p className="text-[11px] text-[#78716C]">
                Show quick Replace buttons over every image slot on the page
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleEditMode}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                editMode
                  ? 'bg-[#9E1B1B] text-white'
                  : 'bg-[#F3E5D8] text-[#1E120C]'
              }`}
            >
              {editMode ? 'Enabled' : 'Disabled'}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#FDF8F2] border border-[#EFE2D3]">
            {(
              [
                { id: 'portraits', label: 'Core Slots' },
                { id: 'galleries', label: 'Galleries & Press' },
                { id: 'brand', label: 'Brand Copy' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === t.id
                    ? 'bg-[#9E1B1B] text-white'
                    : 'text-[#57534E] hover:text-[#1E120C]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {activeTab === 'portraits' && (
            <>
              <p className="text-xs font-bold uppercase tracking-wider text-[#7C3A13]">
                Primary Identity &amp; Hero Slots (Checklist 1, 2, 4, 7)
              </p>
              <SlotUploadRow
                label="1. brand_logo"
                hint="Top-left header emblem (1:1 square)"
                previewSrc={assets.brand_logo}
                onFileSelected={(f) => handleSingle('brand_logo', f)}
              />
              <SlotUploadRow
                label="2. hero_cutout_portrait"
                hint="Right side of Cosmic Hero banner (3:4 portrait)"
                previewSrc={assets.hero_cutout_portrait}
                onFileSelected={(f) => handleSingle('hero_cutout_portrait', f)}
              />
              <SlotUploadRow
                label="4. about_mandala_portrait"
                hint="Right panel of About section over mandala"
                previewSrc={assets.about_mandala_portrait}
                onFileSelected={(f) => handleSingle('about_mandala_portrait', f)}
              />
              <SlotUploadRow
                label="7. award_photo"
                hint="Framed Global Recognition ceremony (4:5)"
                previewSrc={assets.award_photo}
                onFileSelected={(f) => handleSingle('award_photo', f)}
              />

              <p className="pt-2 text-xs font-bold uppercase tracking-wider text-[#7C3A13]">
                Book Covers &amp; Podcasts (Checklist 8 &amp; 9)
              </p>
              {BOOKS.map((book, idx) => (
                <SlotUploadRow
                  key={book.id}
                  label={`8. book_covers[${idx + 1}]`}
                  hint={`${book.title} (3:4 vertical)`}
                  previewSrc={assets.book_covers[idx]}
                  onFileSelected={(f) => handleIndexed('book_covers', idx, f)}
                />
              ))}
              {PODCASTS.slice(0, 3).map((pod, idx) => (
                <SlotUploadRow
                  key={pod.id}
                  label={`9. podcast_thumbnails[${idx + 1}]`}
                  hint={`${pod.title} (16:9 landscape)`}
                  previewSrc={assets.podcast_thumbnails[idx]}
                  onFileSelected={(f) => handleIndexed('podcast_thumbnails', idx, f)}
                />
              ))}
            </>
          )}

          {activeTab === 'galleries' && (
            <>
              <p className="text-xs font-bold uppercase tracking-wider text-[#7C3A13]">
                6. celebrity_gallery[1..5] (3:4 Portraits)
              </p>
              {CELEBRITY_MOMENTS.map((m, idx) => (
                <SlotUploadRow
                  key={m.id}
                  label={`Celebrity Slot ${idx + 1}`}
                  hint={m.caption}
                  previewSrc={assets.celebrity_gallery[idx]}
                  onFileSelected={(f) => handleIndexed('celebrity_gallery', idx, f)}
                />
              ))}

              <p className="pt-2 text-xs font-bold uppercase tracking-wider text-[#7C3A13]">
                3. media_logos[1..8] (Featured On Cards)
              </p>
              {MEDIA_SPOTLIGHT_NAMES.map((name, idx) => (
                <SlotUploadRow
                  key={name}
                  label={`Media Logo ${idx + 1}`}
                  hint={`Replaces ${name}`}
                  previewSrc={assets.media_logos[idx]}
                  onFileSelected={(f) => handleIndexed('media_logos', idx, f)}
                />
              ))}

              <p className="pt-2 text-xs font-bold uppercase tracking-wider text-[#7C3A13]">
                5. as_seen_on_logos[1..6] (About Panel Bar)
              </p>
              {AS_SEEN_ON_NAMES.map((name, idx) => (
                <SlotUploadRow
                  key={name}
                  label={`Press Badge ${idx + 1}`}
                  hint={`Replaces ${name}`}
                  previewSrc={assets.as_seen_on_logos[idx]}
                  onFileSelected={(f) => handleIndexed('as_seen_on_logos', idx, f)}
                />
              ))}
            </>
          )}

          {activeTab === 'brand' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#57534E] mb-1">
                  Astrologer / Brand Name
                </label>
                <input
                  type="text"
                  value={profile.brandName}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, brandName: e.target.value })
                  }
                  className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3.5 py-2.5 text-sm font-semibold text-[#1E120C]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#57534E] mb-1">
                  Header Subtitle
                </label>
                <input
                  type="text"
                  value={profile.subtitle}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, subtitle: e.target.value })
                  }
                  className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3.5 py-2.5 text-sm text-[#1E120C]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#57534E] mb-1">
                  Live Platform Name (Hero Headline)
                </label>
                <input
                  type="text"
                  value={profile.platformName}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, platformName: e.target.value })
                  }
                  className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3.5 py-2.5 text-sm text-[#1E120C]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#57534E] mb-1">
                  Consultation Helpline
                </label>
                <input
                  type="text"
                  value={profile.phone}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, phone: e.target.value })
                  }
                  className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3.5 py-2.5 text-sm text-[#1E120C]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#57534E] mb-1">
                  About Biography (Paragraph 1)
                </label>
                <textarea
                  rows={4}
                  value={profile.bioIntro}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, bioIntro: e.target.value })
                  }
                  className="w-full rounded-xl bg-white border border-[#E2D0BC] px-3.5 py-2 text-xs leading-relaxed text-[#1E120C]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 bg-white border-t border-[#EFE2D3] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E2D0BC] text-xs font-semibold text-[#57534E] hover:text-[#9E1B1B] hover:border-[#9E1B1B] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#9E1B1B] hover:bg-[#7A1212] text-white text-xs font-bold cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Done Editing
          </button>
        </div>
      </div>
    </div>
  );
}
