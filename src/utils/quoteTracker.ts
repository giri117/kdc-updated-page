export type EnquiryChannel = 'form' | 'whatsapp' | 'email';
export type EnquirySource = 'catering' | 'export';

export interface TrackEnquiryPayload {
  quoteId: string;
  source: EnquirySource;
  channel: EnquiryChannel;
  fullName?: string;
  mobileNumber?: string;
  email?: string;
  occasion?: string;
  eventDate?: string;
  cateringStyle?: string;
  guestCount?: number;
  location?: string;
  callbackDate?: string;
  callbackTime?: string;
  specialNotes?: string;
  selectedDishes?: string[];
}

export function generateQuoteId(source: EnquirySource = 'catering'): string {
  const now = new Date();
  const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return source === 'export' ? `KDC-EXP-${ym}-${rand}` : `KDC-${ym}-${rand}`;
}

/**
 * Persists an enquiry interaction (Form, WhatsApp, or Email) to MongoDB
 * via /api/quote using keepalive so outbound links never cancel the request.
 */
export function trackEnquiryToDb(payload: TrackEnquiryPayload): void {
  try {
    const cleanPhone = (payload.mobileNumber || '').replace(/\D/g, '').slice(-10);
    const body = JSON.stringify({
      quoteId: payload.quoteId,
      source: payload.source,
      channel: payload.channel,
      fullName: (payload.fullName || '').trim() || 'Guest',
      mobileNumber: cleanPhone,
      email: (payload.email || '').trim(),
      occasion:
        payload.occasion ||
        (payload.source === 'export'
          ? 'Worldwide Export Packaging Order'
          : 'Catering Enquiry'),
      eventDate: payload.eventDate || '',
      cateringStyle:
        payload.cateringStyle ||
        (payload.source === 'export' ? 'Worldwide Export' : 'Pure Vegetarian'),
      guestCount: Number(payload.guestCount) || 0,
      location: (payload.location || '').trim(),
      callbackDate: payload.callbackDate || '',
      callbackTime: payload.callbackTime || '',
      specialNotes: (payload.specialNotes || '').trim(),
      selectedDishes: Array.isArray(payload.selectedDishes)
        ? payload.selectedDishes
        : [],
    });

    void fetch('/api/quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {
      // Never block the user from opening WhatsApp or Email if network fails
    });
  } catch {
    // Ignore client serialization issues
  }
}
