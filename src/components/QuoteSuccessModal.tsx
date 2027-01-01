import React from 'react';
import {
  Bell,
  CalendarPlus,
  CheckCircle2,
  Mail,
  Phone,
  X,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { QuoteFormData } from './QuoteForm';
import { Language, translations } from '../data/translations';
import { getLocalizedDishName } from '../data/specialities';
import { trackEnquiryToDb } from '../utils/quoteTracker';

interface QuoteSuccessModalProps {
  currentLang: Language;
  isOpen: boolean;
  onClose: () => void;
  data: QuoteFormData | null;
  quoteId: string;
}

export const QuoteSuccessModal: React.FC<QuoteSuccessModalProps> = ({
  currentLang,
  isOpen,
  onClose,
  data,
  quoteId,
}) => {
  if (!isOpen || !data) return null;

  const m = translations[currentLang].modal;
  const q = translations[currentLang].quote;
  const localizedOccasion =
    q.occasionsOptions.find((opt) => opt.value === data.occasion)?.label || data.occasion;
  const localizedStyle =
    data.cateringStyle === 'Pure Vegetarian'
      ? q.styleVeg
      : data.cateringStyle === 'Non-Veg'
      ? q.styleNonVeg
      : q.styleMixed;

  const selectedItems = data.selectedDishes || [];
  const scheduledReminders = data.scheduledReminders || [];

  const whatsappMsg =
    `*Kanaka Durga Caterers - New Quote Submission*\n` +
    `• *Ref ID:* ${quoteId}\n` +
    `• *Client Name:* ${data.fullName}\n` +
    `• *Phone:* +91 ${data.mobileNumber}\n` +
    (data.email ? `• *Client Email:* ${data.email}\n` : '') +
    `• *Occasion:* ${data.occasion}\n` +
    `• *Event Date:* ${data.eventDate}\n` +
    `• *Guests:* ${data.guestCount}\n` +
    `• *Menu Style:* ${data.cateringStyle}\n` +
    `• *Location:* ${data.location || 'Guntur/Andhra'}\n` +
    (data.callbackDate || data.callbackTime
      ? `• *Callback Window:* ${data.callbackDate || 'Any Date'} (${data.callbackTime || 'Any Time'})\n`
      : '') +
    (scheduledReminders.length > 0
      ? `\n*Scheduled Future-Day Reminders:*\n` +
        scheduledReminders
          .map((rem) => `• ${rem.label}: ${rem.date} at ${rem.timeLabel}`)
          .join('\n') +
        `\n`
      : '') +
    (selectedItems.length > 0
      ? `\n*Selected Menu Items (${selectedItems.length}):*\n` +
        selectedItems.map((item, idx) => `${idx + 1}. ${item}`).join('\n') +
        `\n`
      : '') +
    (data.specialNotes ? `\n• *Notes:* ${data.specialNotes}\n` : '') +
    `\nPlease provide formal menu quotation and confirm availability.`;

  const emailSubject = `Event Quote Request (${quoteId}) - ${data.fullName} (${data.eventDate})`;
  const emailBody = whatsappMsg.replace(/\*/g, '');

  const whatsappUrl = CONTACTS.whatsappPrimary(whatsappMsg);
  const mailtoUrl = CONTACTS.mailtoQuote(emailSubject, emailBody);

  const handleDownloadCalendarIcs = () => {
    const callbackDate = data.callbackDate?.trim();
    if (!callbackDate || !/^\d{4}-\d{2}-\d{2}$/.test(callbackDate)) return;

    const callbackTime = data.callbackTime?.trim() || '09:00 AM - 10:00 AM';
    const slotMatch = /^(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(callbackTime);
    let startMinutes = 9 * 60;
    if (slotMatch) {
      let hour = parseInt(slotMatch[1], 10);
      const minute = parseInt(slotMatch[2], 10);
      const meridiem = slotMatch[3].toUpperCase();
      if (meridiem === 'PM' && hour !== 12) hour += 12;
      if (meridiem === 'AM' && hour === 12) hour = 0;
      startMinutes = hour * 60 + minute;
    }
    const endMinutes = Math.min(23 * 60 + 59, startMinutes + 60);
    const baseMs = Date.parse(`${callbackDate}T00:00:00.000+05:30`);
    const formatIcsUtc = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    const escapeIcs = (value: string) =>
      value
        .replace(/\\/g, '\\\\')
        .replace(/;/g, '\\;')
        .replace(/,/g, '\\,')
        .replace(/\r?\n/g, '\\n');

    const startUtc = new Date(baseMs + startMinutes * 60 * 1000);
    const endUtc = new Date(baseMs + endMinutes * 60 * 1000);
    const dayStartUtc = new Date(baseMs + 7 * 60 * 60 * 1000);

    const summary = `KDC Callback: ${data.fullName} (+91 ${data.mobileNumber})`;
    const description = [
      `Quote Ref: ${quoteId}`,
      `Client: ${data.fullName} (+91 ${data.mobileNumber})`,
      `Call Window: ${callbackTime}`,
      `Event: ${data.occasion} (${data.eventDate || 'TBD'})`,
      selectedItems.length > 0 ? `Selected Items: ${selectedItems.join(', ')}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Kanaka Durga Caterers//Callback Reminders//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${quoteId}@kanakadurgacaterers`,
      `DTSTAMP:${formatIcsUtc(new Date())}`,
      `DTSTART:${formatIcsUtc(startUtc)}`,
      `DTEND:${formatIcsUtc(endUtc)}`,
      `SUMMARY:${escapeIcs(summary)}`,
      `DESCRIPTION:${escapeIcs(description)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeIcs(`Day-Beginning Reminder: Callback scheduled today (${callbackTime}) for ${data.fullName}`)}`,
      `TRIGGER;VALUE=DATE-TIME:${formatIcsUtc(dayStartUtc)}`,
      'END:VALARM',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeIcs(`10-Min Heads-Up: Callback slot starts in 10 minutes (${callbackTime}) for ${data.fullName}`)}`,
      'TRIGGER:-PT10M',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = `${quoteId}-callback-reminders.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#1C1915] rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-5 sm:p-8 shadow-2xl border-2 border-[#D4AF37]/70 relative text-[#F7F1E5]">
        {/* Top Gold Ornament Bar */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#8E6518] via-[#E5C158] to-[#8E6518]" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-[#A89984] hover:text-[#F7F1E5] hover:bg-[#24211D] transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon & Header */}
        <div className="text-center space-y-2 pt-2">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#162C21] border-2 border-[#2E7D52] text-[#6EE7B7] flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9" />
          </div>

          <span className="font-small-label text-[11px] text-[#E5C158] uppercase tracking-widest block">
            {m.kicker}
          </span>

          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F7F1E5]">
            {m.title}
          </h3>

          <p className="text-xs text-[#D4C8B6]">
            {m.refCode} <strong className="font-mono text-[#E5C158]">{quoteId}</strong>
          </p>
        </div>

        {/* Dispatch Notification Card */}
        <div className="mt-4 p-3.5 rounded-xl bg-[#141210] border border-[#332B1E] text-xs text-[#D4C8B6] space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-[#6EE7B7]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{m.transmittedTitle}</span>
          </div>
          <p className="text-[11px] leading-relaxed break-words">
            {m.transmittedBeforeEmail}{' '}
            <strong className="text-[#E5C158] break-all">{CONTACTS.targetEmail}</strong>
            {m.transmittedAfterEmail}
          </p>
        </div>

        {/* Future-Day Dual Callback Reminders Panel */}
        {scheduledReminders.length > 0 && (
          <div className="mt-3 p-3.5 rounded-xl bg-[#19150E] border border-[#D4AF37]/50 text-xs space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-[#E5C158]">
              <Bell className="w-4 h-4 shrink-0 text-[#D4AF37]" />
              <span>{m.remindersScheduledTitle}</span>
            </div>
            <div className="space-y-1.5">
              {scheduledReminders.map((rem) => (
                <div
                  key={`${rem.kind}-${rem.date}`}
                  className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#141210] border border-[#2E271C] text-[11px]"
                >
                  <span className="font-semibold text-[#F7F1E5]">{rem.label}</span>
                  <span className="text-[#E5C158] font-mono">
                    {rem.date} • {rem.timeLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Submitted Data Summary */}
        <div className="mt-4 p-4 rounded-xl bg-[#141210] border border-[#332B1E] text-xs space-y-2">
          <div className="flex flex-wrap justify-between gap-2 border-b border-[#2E271C] pb-1.5">
            <span className="text-[#A89984]">{m.clientLabel}</span>
            <span className="font-semibold text-[#F7F1E5] text-right">
              {data.fullName} (+91 {data.mobileNumber})
            </span>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-b border-[#2E271C] pb-1.5">
            <span className="text-[#A89984]">{m.occasionDateLabel}</span>
            <span className="font-semibold text-[#F7F1E5] text-right">
              {localizedOccasion} • {data.eventDate}
            </span>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-b border-[#2E271C] pb-1.5">
            <span className="text-[#A89984]">{m.guestsStyleLabel}</span>
            <span className="font-semibold text-[#F7F1E5] text-right tabular-nums">
              {data.guestCount} {m.guestsWord} • {localizedStyle}
            </span>
          </div>
          {data.location && (
            <div className="flex flex-wrap justify-between gap-2 border-b border-[#2E271C] pb-1.5">
              <span className="text-[#A89984]">{m.venueLabel}</span>
              <span className="font-semibold text-[#F7F1E5] text-right break-words max-w-[230px]">
                {data.location}
              </span>
            </div>
          )}

          {/* Full Selected Menu Items Breakdown */}
          <div className="pt-1 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[#E5C158] font-bold">
                <Utensils className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{m.selectedItemsLabel}</span>
              </span>
              <span className="text-[11px] font-bold text-[#6EE7B7] tabular-nums">
                {selectedItems.length}
              </span>
            </div>

            {selectedItems.length === 0 ? (
              <p className="text-[11px] text-[#A89984]">{m.noSelectedItems}</p>
            ) : (
              <ul className="max-h-36 overflow-y-auto space-y-1 pr-1 [scrollbar-width:thin] [scrollbar-color:#D4AF37_#11100E]">
                {selectedItems.map((item, idx) => (
                  <li
                    key={`${item}-${idx}`}
                    className="px-2.5 py-1 rounded-md bg-[#1C1915] border border-[#2E271C] text-[11px] text-[#F7F1E5] break-words"
                  >
                    <span className="text-[#E5C158] font-bold mr-1.5 tabular-nums">
                      {idx + 1}.
                    </span>
                    {getLocalizedDishName(item, currentLang)}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {data.specialNotes && (
            <div className="pt-1.5 border-t border-[#2E271C] text-[11px] text-[#D4C8B6] break-words">
              {data.specialNotes}
            </div>
          )}
        </div>

        {/* Instant Action Links (WhatsApp + Email + Calendar Alarms + Call) */}
        <div className="mt-5 space-y-2.5">
          {/* Action 1: Send Full Quote + Selected Items on WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEnquiryToDb({
                quoteId,
                source: 'catering',
                channel: 'whatsapp',
                fullName: data.fullName,
                mobileNumber: data.mobileNumber,
                email: data.email,
                occasion: data.occasion,
                eventDate: data.eventDate,
                cateringStyle: data.cateringStyle,
                guestCount: data.guestCount,
                location: data.location,
                callbackDate: data.callbackDate,
                callbackTime: data.callbackTime,
                specialNotes: data.specialNotes,
                selectedDishes: selectedItems,
              })
            }
            className="font-btn w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#256D47] hover:bg-[#1E5838] text-white text-xs sm:text-sm shadow-md transition-all active:scale-[0.98]"
          >
            <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
            <span>{m.whatsappBtn}</span>
          </a>

          {/* Action 2: Open Pre-filled Email to Founder */}
          <a
            href={mailtoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEnquiryToDb({
                quoteId,
                source: 'catering',
                channel: 'email',
                fullName: data.fullName,
                mobileNumber: data.mobileNumber,
                email: data.email,
                occasion: data.occasion,
                eventDate: data.eventDate,
                cateringStyle: data.cateringStyle,
                guestCount: data.guestCount,
                location: data.location,
                callbackDate: data.callbackDate,
                callbackTime: data.callbackTime,
                specialNotes: data.specialNotes,
                selectedDishes: selectedItems,
              })
            }
            className="font-btn w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141210] hover:bg-[#24211D] text-[#E5C158] border border-[#D4AF37]/45 text-xs sm:text-sm transition-colors"
          >
            <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>{m.emailBtn}</span>
          </a>

          {/* Optional Action 2b: Download .ics Calendar Alarm File for Future-Day Callback */}
          {scheduledReminders.length > 0 && (
            <button
              type="button"
              onClick={handleDownloadCalendarIcs}
              className="font-btn w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141210] hover:bg-[#24211D] text-[#F7F1E5] border border-[#3E3524] text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <CalendarPlus className="w-4 h-4 text-[#E5C158] shrink-0" />
              <span>{m.calendarReminderBtn}</span>
            </button>
          )}

          {/* Action 3: Call Founder Directly */}
          <a
            href={CONTACTS.primaryTelLink}
            className="font-btn w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 text-[#141210] text-xs sm:text-sm shadow-md transition-all active:scale-[0.98]"
          >
            <Phone className="w-4 h-4 text-[#141210] shrink-0" />
            <span>{m.callBtn}</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl text-xs font-semibold text-[#A89984] hover:text-[#F7F1E5] transition-colors cursor-pointer"
          >
            {m.doneBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
