import React, { useState, useEffect, useRef } from 'react';
import {
  Calendar,
  Phone,
  User,
  Clock,
  ShieldCheck,
  Compass,
  CheckCircle2,
  Lock,
  Info,
  Utensils,
  X,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';
import { getLocalizedDishName } from '../data/specialities';
import { CustomDatePicker } from './CustomDatePicker';
import { CustomTimeSlotPicker } from './CustomTimeSlotPicker';
import { generateQuoteId, trackEnquiryToDb } from '../utils/quoteTracker';

export interface ScheduledReminderSummary {
  kind: 'day_beginning' | 'ten_min_prior';
  label: string;
  timeLabel: string;
  date: string;
}

export interface QuoteFormData {
  fullName: string;
  mobileNumber: string;
  email: string;
  occasion: string;
  eventDate: string;
  cateringStyle: 'Pure Vegetarian' | 'Non-Veg' | 'Veg and Non Veg Mixed';
  guestCount: number;
  location: string;
  callbackDate: string;
  callbackTime: string;
  specialNotes: string;
  selectedDishes: string[];
  emailDispatched?: boolean;
  scheduledReminders?: ScheduledReminderSummary[];
}

interface QuoteFormProps {
  currentLang: Language;
  selectedDishes: string[];
  onRemoveDish?: (dishName: string) => void;
  initialOccasion?: string;
  onSubmitSuccess: (data: QuoteFormData, quoteId: string) => void;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({
  currentLang,
  selectedDishes,
  onRemoveDish,
  initialOccasion,
  onSubmitSuccess,
}) => {
  const t = translations[currentLang];
  const m = translations[currentLang].modal;
  const nowDate = new Date();
  const todayString = `${nowDate.getFullYear()}-${String(nowDate.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(nowDate.getDate()).padStart(2, '0')}`;

  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: '',
    mobileNumber: '',
    email: '',
    occasion: initialOccasion || 'Marriages & Reception Banquets',
    eventDate: '',
    cateringStyle: 'Pure Vegetarian',
    guestCount: 250,
    location: '',
    callbackDate: '',
    callbackTime: 'Immediate / Any Time',
    specialNotes: '',
    selectedDishes: [],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Invisible Bot & Spam Identification Telemetry
  const [honeypot, setHoneypot] = useState('');
  const formMountTime = useRef<number>(Date.now());
  const interactionEventsRef = useRef<number>(0);
  const draftQuoteIdRef = useRef<string>(generateQuoteId('catering'));
  const [lastSubmitTime, setLastSubmitTime] = useState<number>(0);

  const registerUserInteraction = () => {
    interactionEventsRef.current += 1;
  };

  useEffect(() => {
    if (initialOccasion) {
      let matched = initialOccasion;
      if (initialOccasion.includes('Marriage') || initialOccasion.includes('Wedding')) matched = 'Marriages & Reception Banquets';
      else if (initialOccasion.includes('Gruhapravesam')) matched = 'Gruhapravesam & Housewarming';
      else if (initialOccasion.includes('Sreemantham')) matched = 'Sreemantham & Cradle Ceremony';
      else if (initialOccasion.includes('Upanayanam')) matched = 'Upanayanam & Dhoti / Half-Saree';
      else if (initialOccasion.includes('Annadanam')) matched = 'Annadanam & Sacred Mahotsavam';
      else if (initialOccasion.includes('Corporate')) matched = 'Corporate & Political Conclave';
      else if (initialOccasion.includes('Other')) matched = 'Other';
      setFormData(prev => ({ ...prev, occasion: matched }));
    }
  }, [initialOccasion]);

  const guestCountPresets = [50, 100, 250, 500, 1000];

  const handleGuestPreset = (count: number) => {
    setFormData(prev => ({ ...prev, guestCount: count }));
  };

  const resolveCoordsToAddress = async (latitude: number, longitude: number) => {
    try {
      const res = await fetch(
        `/api/reverse-geocode?lat=${encodeURIComponent(latitude)}&lon=${encodeURIComponent(longitude)}`
      );
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.ok && isJson) {
        const data = await res.json();
        const resolved = typeof data?.address === 'string' ? data.address : data?.location;
        if (resolved && typeof resolved === 'string') {
          setFormData(prev => ({
            ...prev,
            location: `${resolved} (Exact GPS)`,
          }));
          return;
        }
      }

      // Client-side fallback when deployed as pure static site (e.g. Netlify drag-and-drop)
      const bdcRes = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
          latitude.toFixed(6)
        )}&longitude=${encodeURIComponent(longitude.toFixed(6))}&localityLanguage=en`
      );
      if (bdcRes.ok) {
        const bdc = await bdcRes.json();
        const parts = [
          bdc?.locality,
          bdc?.city && bdc.city !== bdc.locality ? bdc.city : '',
          bdc?.principalSubdivision,
          bdc?.postcode,
        ]
          .map((v) => (typeof v === 'string' ? v.trim() : ''))
          .filter(Boolean);
        if (parts.length > 0) {
          setFormData(prev => ({
            ...prev,
            location: `${parts.join(', ')} (Exact GPS)`,
          }));
          return;
        }
      }

      setFormData(prev => ({
        ...prev,
        location: `GPS: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
      }));
    } catch {
      setFormData(prev => ({
        ...prev,
        location: `GPS: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
      }));
    } finally {
      setGpsLoading(false);
    }
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setFormError('Geolocation is not supported by your browser. Please type your city/venue name manually.');
      return;
    }

    setFormError(null);
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        await resolveCoordsToAddress(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        // Fallback retry with relaxed accuracy in case high-accuracy GPS times out indoors
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            await resolveCoordsToAddress(pos.coords.latitude, pos.coords.longitude);
          },
          () => {
            setGpsLoading(false);
            setFormError('Could not retrieve exact location. Please allow location permission or type your city/venue name manually.');
          },
          { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 }
        );
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }

    if (!formData.mobileNumber.trim() || formData.mobileNumber.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!formData.eventDate) {
      setFormError('Please select the date of your celebration.');
      return;
    }

    // Validation: Date of event should be in future, past dates cannot be selected
    if (formData.eventDate < todayString) {
      setFormError('Date of event must be in the future. Past dates cannot be selected.');
      return;
    }

    // 1. Silent Honeypot Check
    if (honeypot && honeypot.trim().length > 0) {
      console.warn('Bot detection: honeypot field filled');
      setFormError('Security validation failed. Please refresh and try again.');
      return;
    }

    // 2. Behavioral Human Interaction Check (mouse moves, touch, clicks, typing)
    if (interactionEventsRef.current < 2) {
      console.warn('Bot detection: zero human interaction telemetry');
      setFormError('Please review your inputs before submitting the quote request.');
      return;
    }

    // 3. Fast Submit Heuristic (submitting under 1.8 seconds)
    const timeSpentMs = Date.now() - formMountTime.current;
    if (timeSpentMs < 1800) {
      setFormError('Submission was received unusually fast. Please take a moment to confirm your details.');
      return;
    }

    // 4. Cooldown Rate-Limit Check
    const now = Date.now();
    if (lastSubmitTime && now - lastSubmitTime < 8000) {
      setFormError('Please wait a few seconds before submitting another request.');
      return;
    }

    // 5. Phone format & repeated digit spam check
    const rawPhone = formData.mobileNumber.replace(/\D/g, '');
    const isRepeatedDigits = /^(\d)\1{9}$/.test(rawPhone) || rawPhone === '1234567890' || rawPhone === '9876543210';
    if (isRepeatedDigits) {
      setFormError('Please enter a genuine 10-digit mobile number for Mr. Parvateesam to call you.');
      return;
    }

    // 6. Promotional Link / URL Spam Check
    const spamKeywordsRegex = /(https?:\/\/|www\.|\.com\/|\.ru|\.xyz|casino|viagra|cryptocurrency|telegram:|bit\.ly)/i;
    if (
      spamKeywordsRegex.test(formData.fullName) ||
      spamKeywordsRegex.test(formData.specialNotes) ||
      spamKeywordsRegex.test(formData.location)
    ) {
      setFormError('Promotional messages and links are not permitted.');
      return;
    }

    setIsSubmitting(true);
    setLastSubmitTime(now);

    const quoteId = draftQuoteIdRef.current;

    const payload: QuoteFormData & {
      quoteId: string;
      source: 'catering';
      channel: 'form';
      botProtection: {
        honeypot: string;
        timeSpentMs: number;
        interactionScore: number;
      };
    } = {
      ...formData,
      selectedDishes: [...selectedDishes],
      specialNotes: formData.specialNotes.trim(),
      quoteId,
      source: 'catering',
      channel: 'form',
      botProtection: {
        honeypot,
        timeSpentMs,
        interactionScore: interactionEventsRef.current,
      },
    };

    let emailDispatched = false;
    let scheduledReminders: ScheduledReminderSummary[] | undefined = undefined;
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const isJson = response.headers.get('content-type')?.includes('application/json');
      const resData = isJson ? await response.json().catch(() => null) : null;
      if (!response.ok) {
        if (resData?.error) {
          setFormError(resData.error);
          setIsSubmitting(false);
          return;
        }
      } else if (resData) {
        if (resData?.emailDispatched === true) {
          emailDispatched = true;
        }
        if (Array.isArray(resData?.scheduledReminders) && resData.scheduledReminders.length > 0) {
          scheduledReminders = resData.scheduledReminders;
        }
      }
    } catch (err) {
      console.warn('API submission saved locally:', err);
    }

    const finalQuoteData: QuoteFormData = {
      ...formData,
      selectedDishes: [...selectedDishes],
      emailDispatched,
      scheduledReminders,
    };

    const saved = JSON.parse(localStorage.getItem('kdc_quotes') || '[]');
    saved.unshift({ ...finalQuoteData, quoteId, submittedAt: new Date().toISOString() });
    localStorage.setItem('kdc_quotes', JSON.stringify(saved));

    setIsSubmitting(false);
    draftQuoteIdRef.current = generateQuoteId('catering');
    onSubmitSuccess(finalQuoteData, quoteId);
  };

  const buildDirectWhatsAppUrl = () => {
    const selectedItemsLines =
      selectedDishes.length > 0
        ? `\n\n*Selected Menu Items (${selectedDishes.length}):*\n` +
          selectedDishes.map((dish, idx) => `${idx + 1}. ${dish}`).join('\n')
        : '';

    const msg =
      `*Kanaka Durga Caterers - Event Quote Request*\n` +
      `• *Ref ID:* ${draftQuoteIdRef.current}\n` +
      `• *Name:* ${formData.fullName || 'Guest'}\n` +
      `• *Mobile:* +91 ${formData.mobileNumber || 'Not provided'}\n` +
      (formData.email ? `• *Email:* ${formData.email}\n` : '') +
      `• *Occasion:* ${formData.occasion}\n` +
      `• *Date:* ${formData.eventDate || 'TBD'}\n` +
      `• *Guests:* ${formData.guestCount}\n` +
      `• *Menu Style:* ${formData.cateringStyle}\n` +
      `• *Venue / Town:* ${formData.location || 'Guntur/Andhra'}\n` +
      `• *Preferred Call Slot:* ${formData.callbackTime}` +
      selectedItemsLines +
      (formData.specialNotes ? `\n\n• *Special Wishes:* ${formData.specialNotes}` : '') +
      `\n\nPlease provide formal catering quotation and confirm auspicious date availability.`;

    return CONTACTS.whatsappPrimary(msg);
  };

  const directWhatsAppUrl = buildDirectWhatsAppUrl();

  return (
    <section id="quote-section" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-36">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-[#241E14] via-[#1C1915] to-[#241E14] text-[#F7F1E5] rounded-2xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-[#D4AF37]/45 shadow-lg">
        <div>
          <span className="font-small-label inline-block text-[10.5px] uppercase tracking-widest text-[#E5C158] mb-1">
            {t.quote.badge}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#F7F1E5]">
            {t.quote.title}
          </h2>
          <p className="text-xs text-[#D4C8B6] mt-1 max-w-2xl">
            {t.quote.sub}
          </p>
        </div>

        <div className="flex-shrink-0 flex items-center gap-2.5 text-[#F7F1E5]">
          <Phone className="w-4 h-4 text-[#D4AF37]" />
          <div className="text-right">
            <span className="font-small-label block text-[9.5px] text-[#A89984] uppercase tracking-wider">
              {t.quote.directHelpline}
            </span>
            <a
              href={CONTACTS.primaryTelLink}
              className="text-sm font-bold font-mono text-[#E5C158] hover:text-[#F7DF94] transition-colors cursor-pointer tabular-nums"
            >
              7416122442
            </a>
          </div>
        </div>
      </div>

      {/* Grid: Form on Left (Col 8) & Highlights Card on Right (Col 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Container */}
        <div className="lg:col-span-8 bg-[#181613] rounded-2xl border border-[#332B1E] p-6 sm:p-8 shadow-md">
          <form
            onSubmit={handleSubmit}
            onMouseMove={registerUserInteraction}
            onKeyDown={registerUserInteraction}
            onTouchStart={registerUserInteraction}
            onFocusCapture={registerUserInteraction}
            className="space-y-8"
          >
            {formError && (
              <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs font-medium flex items-center gap-2">
                <Info className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* 1. Contact Details */}
            <div className="bg-[#1C1915] rounded-xl p-5 border border-[#332B1E] space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#2E271C]">
                <User className="w-4 h-4 text-[#D4AF37]" />
                <h3 className="font-serif text-base font-semibold text-[#F7F1E5]">
                  {t.quote.sec1Title}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    {t.quote.fullNameLabel} <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder={t.quote.fullNamePh}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] placeholder:text-[#7D705E] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    {t.quote.mobileLabel} <span className="text-red-400">*</span>
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-[#3B3224] bg-[#24201A] text-xs font-bold text-[#E5C158]">
                      IN +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={formData.mobileNumber}
                      onChange={e =>
                        setFormData({
                          ...formData,
                          mobileNumber: e.target.value.replace(/\D/g, ''),
                        })
                      }
                      placeholder={t.quote.mobilePh}
                      className="w-full px-3.5 py-2.5 rounded-r-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] placeholder:text-[#7D705E] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] tabular-nums"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    {t.quote.emailLabel} <span className="text-[#A89984] font-normal">{t.quote.emailOptional}</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t.quote.emailPh}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] placeholder:text-[#7D705E] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                  />
                </div>
              </div>
            </div>

            {/* 2. Event Details */}
            <div className="bg-[#1C1915] rounded-xl p-5 border border-[#332B1E] space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#2E271C]">
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <h3 className="font-serif text-base font-semibold text-[#F7F1E5]">
                  {t.quote.sec2Title}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Event Occasion */}
                <div>
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    {t.quote.occasionLabel} <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={formData.occasion}
                    onChange={e => setFormData({ ...formData, occasion: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] cursor-pointer"
                  >
                    {t.quote.occasionsOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>

                {/* Date of Event - Enforce future dates only */}
                <div>
                  <label htmlFor="quote-event-date" className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    {t.quote.eventDateLabel} <span className="text-red-400">*</span>
                  </label>
                  <CustomDatePicker
                    id="quote-event-date"
                    required
                    align="right"
                    min={todayString}
                    value={formData.eventDate}
                    currentLang={currentLang}
                    onChange={val => setFormData({ ...formData, eventDate: val })}
                  />
                  <span className="text-[10px] text-[#A89984] mt-0.5 block">
                    {t.quote.eventDateHint}
                  </span>
                </div>

                {/* Catering Menu Style */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-2">
                    {t.quote.menuStyleLabel}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'Pure Vegetarian', label: t.quote.styleVeg },
                      { id: 'Non-Veg', label: t.quote.styleNonVeg },
                      { id: 'Veg and Non Veg Mixed', label: t.quote.styleMixed },
                    ].map(style => (
                      <label
                        key={style.id}
                        className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer text-xs font-semibold transition-all ${
                          formData.cateringStyle === style.id
                            ? 'border-[#D4AF37] bg-[#28221A] text-[#E5C158]'
                            : 'border-[#332B1E] bg-[#141210] text-[#D4C8B6] hover:border-[#D4AF37]/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="cateringStyle"
                          value={style.id}
                          checked={formData.cateringStyle === style.id}
                          onChange={() =>
                            setFormData({
                              ...formData,
                              cateringStyle: style.id as any,
                            })
                          }
                          className="accent-[#D4AF37] cursor-pointer"
                        />
                        <span>{style.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Expected Guests Count */}
                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-[#F7F1E5]">
                      {t.quote.guestCountLabel} <span className="text-red-400">*</span>
                    </label>
                    <span className="text-[11px] text-[#A89984]">{t.quote.guestCountHint}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="number"
                      min={25}
                      max={50000}
                      value={formData.guestCount}
                      onChange={e =>
                        setFormData({
                          ...formData,
                          guestCount: Math.max(1, parseInt(e.target.value) || 0),
                        })
                      }
                      className="w-28 px-3 py-2 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm font-bold text-[#F7F1E5] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] tabular-nums"
                    />

                    {guestCountPresets.map(preset => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handleGuestPreset(preset)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer tabular-nums ${
                          formData.guestCount === preset
                            ? 'bg-[#D4AF37] text-[#141210]'
                            : 'bg-[#141210] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/50'
                        }`}
                      >
                        {preset}{preset === 1000 ? '+' : ''}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Event Location / Venue Address */}
                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-[#F7F1E5]">
                      {t.quote.locationLabel}
                    </label>
                    <button
                      type="button"
                      onClick={handleGetLocation}
                      disabled={gpsLoading}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6EE7B7] hover:text-[#34D399] cursor-pointer"
                    >
                      <Compass className={`w-3.5 h-3.5 ${gpsLoading ? 'animate-spin' : ''}`} />
                      <span>{gpsLoading ? t.quote.gpsLoading : t.quote.gpsBtn}</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                    placeholder={t.quote.locationPh}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] placeholder:text-[#7D705E] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                  />
                  <span className="text-[10.5px] text-[#A89984] mt-1 block">
                    {t.quote.locationHint}
                  </span>
                </div>
              </div>
            </div>

            {/* 3. When should our team call you */}
            <div className="bg-[#1C1915] rounded-xl p-5 border border-[#332B1E] space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#2E271C]">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <h3 className="font-serif text-base font-semibold text-[#F7F1E5]">
                  {t.quote.sec3Title}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Callback Date */}
                <div>
                  <label htmlFor="quote-callback-date" className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    {t.quote.callbackDateLabel}
                  </label>
                  <CustomDatePicker
                    id="quote-callback-date"
                    min={todayString}
                    value={formData.callbackDate}
                    currentLang={currentLang}
                    onChange={val => setFormData({ ...formData, callbackDate: val })}
                  />
                </div>

                {/* Call Time Slot (Matched to CustomDatePicker sizing + Hourly Precision) */}
                <div>
                  <label htmlFor="quote-callback-time" className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    {t.quote.callbackTimeLabel}
                  </label>
                  <CustomTimeSlotPicker
                    id="quote-callback-time"
                    value={formData.callbackTime}
                    options={t.quote.timeSlots}
                    onChange={val => setFormData({ ...formData, callbackTime: val })}
                    ariaLabel={t.quote.callbackTimeLabel}
                  />
                </div>

                {formData.callbackDate && formData.callbackDate > todayString && (
                  <div className="sm:col-span-2 px-3 py-2 rounded-lg bg-[#141210] border border-[#D4AF37]/35 text-[11px] text-[#E5C158] flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" />
                    <span>{t.quote.callbackReminderHint}</span>
                  </div>
                )}

                {/* Special Notes / Menu Preferences */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    {t.quote.notesLabel} <span className="text-[#A89984] font-normal">{t.quote.emailOptional}</span>
                  </label>
                  <textarea
                    rows={3}
                    value={formData.specialNotes}
                    onChange={e => setFormData({ ...formData, specialNotes: e.target.value })}
                    placeholder={t.quote.notesPh}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] placeholder:text-[#7D705E] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] resize-none"
                  />
                  <div className="mt-3 p-3.5 rounded-xl bg-[#141210] border border-[#D4AF37]/30 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E5C158]">
                        <Utensils className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>{t.quote.includedFromSpec}</span>
                      </span>
                      <span className="text-[11px] font-bold text-[#6EE7B7] tabular-nums">
                        {selectedDishes.length}
                      </span>
                    </div>

                    {selectedDishes.length === 0 ? (
                      <p className="text-[11px] text-[#A89984]">{m.noSelectedItems}</p>
                    ) : (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-1 [scrollbar-width:thin] [scrollbar-color:#D4AF37_#11100E]">
                        {selectedDishes.map((dish, idx) => (
                          <li
                            key={`${dish}-${idx}`}
                            className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#1C1915] border border-[#2E261B] text-[11px] text-[#F7F1E5] min-w-0"
                          >
                            <span className="truncate">
                              <span className="text-[#E5C158] font-bold mr-1 tabular-nums">
                                {idx + 1}.
                              </span>
                              {getLocalizedDishName(dish, currentLang)}
                            </span>
                            {onRemoveDish && (
                              <button
                                type="button"
                                onClick={() => onRemoveDish(dish)}
                                className="text-[#A89984] hover:text-red-300 shrink-0 cursor-pointer"
                                aria-label={`Remove ${dish}`}
                              >
                                <X className="w-3 h-3" />
                              </button>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Invisible Honeypot input without any visible or overlapping text */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="company_security_fax">Do not fill this field</label>
              <input
                type="text"
                id="company_security_fax"
                name="company_security_fax"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={e => setHoneypot(e.target.value)}
              />
            </div>

            {/* Submit & WhatsApp Buttons Under the Form */}
            <div className="pt-2 space-y-2.5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="font-btn btn-gold-shimmer w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 hover:-translate-y-0.5 text-[#141210] text-xs sm:text-sm tracking-wide shadow-sm transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>{isSubmitting ? t.quote.submittingBtn : t.quote.submitBtn}</span>
              </button>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEnquiryToDb({
                    quoteId: draftQuoteIdRef.current,
                    source: 'catering',
                    channel: 'whatsapp',
                    fullName: formData.fullName,
                    mobileNumber: formData.mobileNumber,
                    email: formData.email,
                    occasion: formData.occasion,
                    eventDate: formData.eventDate,
                    cateringStyle: formData.cateringStyle,
                    guestCount: formData.guestCount,
                    location: formData.location,
                    callbackDate: formData.callbackDate,
                    callbackTime: formData.callbackTime,
                    specialNotes: formData.specialNotes,
                    selectedDishes: [...selectedDishes],
                  })
                }
                className="font-btn w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#162C21] text-[#6EE7B7] border border-[#2E7D52]/60 text-xs"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span>{t.quote.whatsappSendBtn}</span>
              </a>
            </div>
          </form>
        </div>

        {/* Right Side Card: What Happens Next? */}
        <div className="lg:col-span-4 bg-[#1C1915] rounded-2xl border border-[#332B1E] p-6 shadow-md space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-[#2E271C]">
            <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
            <div>
              <h4 className="font-serif font-semibold text-base text-[#F7F1E5]">
                {t.quote.whatsNextTitle}
              </h4>
              <span className="font-small-label text-[9.5px] text-[#6EE7B7] uppercase tracking-wider block">
                {t.quote.instantGuarantee}
              </span>
            </div>
          </div>

          <ul className="space-y-4 text-xs text-[#D4C8B6]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#F7F1E5] block font-semibold">
                  {t.quote.next1Title}
                </strong>
                <span>{t.quote.next1Desc}</span>
              </div>
            </li>

            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#F7F1E5] block font-semibold">
                  {t.quote.next2Title}
                </strong>
                <span>{t.quote.next2Desc}</span>
              </div>
            </li>

            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#F7F1E5] block font-semibold">
                  {t.quote.next3Title}
                </strong>
                <span>{t.quote.next3Desc}</span>
              </div>
            </li>
          </ul>

          {/* Lock Privacy note */}
          <div className="pt-3 border-t border-[#2E271C] flex items-center justify-center gap-1.5 text-[10px] text-[#A89984]">
            <Lock className="w-3 h-3 text-[#D4AF37]" />
            <span>{t.quote.privacyNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
