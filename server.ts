import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  ALLOWED_CHANNELS,
  ALLOWED_SOURCES,
  ALLOWED_STATUSES,
  CateringEnquiry,
  ExportEnquiry,
  connectMongo,
  escapeRegExp,
  getEnquiryModel,
  getEnquiryModelByQuoteId,
  getTableStats,
  isMongoConfigured,
  sanitizeChannel,
  sanitizeQuoteId,
  sanitizeSource,
  sanitizeString,
  upsertEnquiryInDb,
} from './server/mongo.mjs';
import {
  claimFirstRunOwnerPassword,
  extractBearerToken,
  getAdminAuthStatus,
  isRateLimited,
  verifyOwnerLoginPassword,
  verifyOwnerToken,
} from './server/auth.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

interface QuotePayload {
  quoteId?: string;
  fullName: string;
  mobileNumber: string;
  email?: string;
  occasion: string;
  eventDate: string;
  cateringStyle: string;
  guestCount: string | number;
  location?: string;
  callbackDate?: string;
  callbackTime?: string;
  specialNotes?: string;
  selectedDishes?: string[];
}

interface BotProtectionPayload {
  honeypot?: string;
  timeSpentMs?: number;
  interactionScore?: number;
  captchaAnswer?: number;
  captchaExpected?: number;
}

type ReminderKind = 'day_beginning' | 'ten_min_prior';

interface ScheduledCallbackReminder {
  id: string;
  quoteId: string;
  kind: ReminderKind;
  label: string;
  callbackDate: string;
  callbackTime: string;
  timeLabel: string;
  triggerIso: string;
  triggerAtUtcMs: number;
  status: 'pending' | 'sent';
  sentAt?: string;
  fullName: string;
  mobileNumber: string;
  occasion: string;
  eventDate: string;
  guestCount: string | number;
  location: string;
  selectedDishes: string[];
}

const savedQuotes: Array<
  QuotePayload & {
    id: string;
    createdAt: string;
    emailDispatched: boolean;
    scheduledReminders: Array<{
      kind: ReminderKind;
      label: string;
      timeLabel: string;
      date: string;
    }>;
  }
> = [];

const DEFAULT_TARGET_EMAIL = 'kanakadurgacaterings@gmail.com';
const TARGET_EMAIL = process.env.QUOTE_RECIPIENT_EMAIL?.trim() || DEFAULT_TARGET_EMAIL;
const ipRequestTimestamps = new Map<string, number>();

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DATA_DIR = path.resolve(__dirname, '.data');
const REMINDERS_FILE = path.resolve(DATA_DIR, 'callback_reminders.json');

let scheduledRemindersStore: ScheduledCallbackReminder[] = loadPersistedReminders();
let isProcessingReminders = false;

function loadPersistedReminders(): ScheduledCallbackReminder[] {
  try {
    if (!REMINDERS_FILE.startsWith(DATA_DIR + path.sep)) return [];
    if (!fs.existsSync(REMINDERS_FILE)) return [];
    const raw = fs.readFileSync(REMINDERS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function savePersistedReminders(): void {
  try {
    if (!REMINDERS_FILE.startsWith(DATA_DIR + path.sep)) return;
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(REMINDERS_FILE, JSON.stringify(scheduledRemindersStore, null, 2), 'utf8');
  } catch (err) {
    console.warn(
      '[Reminder Store Warning]',
      err instanceof Error ? err.message : 'Unable to persist reminders file'
    );
  }
}

function getTodayIST(): string {
  return new Date(Date.now() + IST_OFFSET_MS).toISOString().slice(0, 10);
}

function isValidIsoDate(dateStr: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

function parseSlotStartMinutesIST(callbackTime: string): number {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(callbackTime.trim());
  if (!match) {
    // Default to 09:00 AM IST for 'Immediate / Any Time' on a scheduled future date
    return 9 * 60;
  }
  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const meridiem = match[3].toUpperCase();
  if (meridiem === 'PM' && hour !== 12) hour += 12;
  if (meridiem === 'AM' && hour === 12) hour = 0;
  return hour * 60 + minute;
}

function formatMinutesIST(totalMinutes: number): string {
  const clamped = Math.max(0, Math.min(23 * 60 + 59, totalMinutes));
  const hour24 = Math.floor(clamped / 60);
  const minute = clamped % 60;
  const meridiem = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${String(hour12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${meridiem} IST`;
}

function istDateMinutesToUtcMs(dateStr: string, totalMinutesFromMidnight: number): number {
  const baseMs = Date.parse(`${dateStr}T00:00:00.000+05:30`);
  return baseMs + totalMinutesFromMidnight * 60 * 1000;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function createSmtpTransport() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT || '587');

  if (!host || !user || !pass) {
    return null;
  }

  return {
    user,
    transporter: nodemailer.createTransport({
      host,
      port: Number.isFinite(port) && port > 0 ? port : 587,
      secure: port === 465,
      auth: { user, pass },
    }),
  };
}

async function sendQuoteNotificationEmail(
  record: QuotePayload & {
    id: string;
    createdAt: string;
    scheduledReminders?: Array<{ kind: ReminderKind; label: string; timeLabel: string; date: string }>;
  }
): Promise<boolean> {
  const smtp = createSmtpTransport();
  if (!smtp) {
    return false;
  }

  const dishes = Array.isArray(record.selectedDishes) ? record.selectedDishes : [];
  const plainDishes =
    dishes.length > 0
      ? dishes.map((item, idx) => `  ${idx + 1}. ${item}`).join('\n')
      : '  None selected specifically';

  const remindersText =
    record.scheduledReminders && record.scheduledReminders.length > 0
      ? `\nScheduled Callback Reminders (${record.callbackDate}):\n` +
        record.scheduledReminders.map(r => `  - ${r.label}: ${r.timeLabel}`).join('\n') +
        '\n'
      : '';

  const textBody = [
    `Kanaka Durga Caterers - New Quote Request (${record.id})`,
    `--------------------------------------------------`,
    `Client Name: ${record.fullName}`,
    `Mobile Number: +91 ${record.mobileNumber}`,
    `Client Email: ${record.email || 'Not provided'}`,
    `Occasion: ${record.occasion}`,
    `Event Date: ${record.eventDate || 'TBD'}`,
    `Catering Style: ${record.cateringStyle}`,
    `Expected Guests: ${record.guestCount}`,
    `Venue / Location: ${record.location || 'Not specified'}`,
    `Callback Preference: ${record.callbackDate || 'Any Date'} (${record.callbackTime || 'Any Time'})`,
    remindersText,
    `Selected Menu Items (${dishes.length}):`,
    plainDishes,
    ``,
    `Special Notes:`,
    record.specialNotes || 'None',
  ].join('\n');

  const htmlDishes =
    dishes.length > 0
      ? `<ol style="margin:8px 0 0;padding-left:20px;">${dishes
          .map(item => `<li style="margin:4px 0;">${escapeHtml(item)}</li>`)
          .join('')}</ol>`
      : '<p style="margin:6px 0 0;color:#666;">None selected specifically</p>';

  const htmlReminders =
    record.scheduledReminders && record.scheduledReminders.length > 0
      ? `<div style="margin-top:14px;padding:12px;background:#fff9eb;border:1px solid #d4af37;border-radius:8px;">
          <strong style="color:#8e6518;">Scheduled Future-Day Callback Reminders (${escapeHtml(
            record.callbackDate || ''
          )})</strong>
          <ul style="margin:6px 0 0;padding-left:18px;">
            ${record.scheduledReminders
              .map(
                r =>
                  `<li style="margin:3px 0;">${escapeHtml(r.label)}: <strong>${escapeHtml(
                    r.timeLabel
                  )}</strong></li>`
              )
              .join('')}
          </ul>
        </div>`
      : '';

  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#1f1a14;border:1px solid #d4af37;border-radius:12px;overflow:hidden;">
      <div style="background:#141210;color:#f7f1e5;padding:18px 24px;border-bottom:2px solid #d4af37;">
        <h2 style="margin:0;color:#e5c158;">Kanaka Durga Caterers — New Quote Request</h2>
        <p style="margin:4px 0 0;font-size:13px;color:#d4c8b6;">Reference ID: <strong>${escapeHtml(record.id)}</strong></p>
      </div>
      <div style="padding:20px 24px;background:#faf8f5;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:6px 0;color:#6b5e4d;width:170px;">Client Name</td><td style="padding:6px 0;font-weight:bold;">${escapeHtml(record.fullName)}</td></tr>
          <tr><td style="padding:6px 0;color:#6b5e4d;">Mobile Number</td><td style="padding:6px 0;font-weight:bold;">+91 ${escapeHtml(record.mobileNumber)}</td></tr>
          <tr><td style="padding:6px 0;color:#6b5e4d;">Client Email</td><td style="padding:6px 0;">${escapeHtml(record.email || 'Not provided')}</td></tr>
          <tr><td style="padding:6px 0;color:#6b5e4d;">Occasion</td><td style="padding:6px 0;">${escapeHtml(record.occasion)}</td></tr>
          <tr><td style="padding:6px 0;color:#6b5e4d;">Event Date</td><td style="padding:6px 0;font-weight:bold;">${escapeHtml(record.eventDate || 'TBD')}</td></tr>
          <tr><td style="padding:6px 0;color:#6b5e4d;">Catering Style</td><td style="padding:6px 0;">${escapeHtml(record.cateringStyle)}</td></tr>
          <tr><td style="padding:6px 0;color:#6b5e4d;">Guest Count</td><td style="padding:6px 0;font-weight:bold;">${escapeHtml(String(record.guestCount))}</td></tr>
          <tr><td style="padding:6px 0;color:#6b5e4d;">Venue / Location</td><td style="padding:6px 0;">${escapeHtml(record.location || 'Not specified')}</td></tr>
          <tr><td style="padding:6px 0;color:#6b5e4d;">Callback Window</td><td style="padding:6px 0;">${escapeHtml(`${record.callbackDate || 'Any Date'} · ${record.callbackTime || 'Any Time'}`)}</td></tr>
        </table>
        ${htmlReminders}
        <div style="margin-top:16px;padding:14px;background:#ffffff;border:1px solid #e6dcc8;border-radius:8px;">
          <strong style="color:#8e6518;">Selected Menu Items (${dishes.length})</strong>
          ${htmlDishes}
        </div>
        ${
          record.specialNotes
            ? `<div style="margin-top:14px;padding:12px;background:#ffffff;border:1px solid #e6dcc8;border-radius:8px;">
                <strong style="color:#8e6518;">Special Notes</strong>
                <p style="margin:6px 0 0;white-space:pre-line;">${escapeHtml(record.specialNotes)}</p>
              </div>`
            : ''
        }
      </div>
    </div>
  `;

  try {
    await smtp.transporter.sendMail({
      from: process.env.SMTP_FROM?.trim() || smtp.user,
      to: TARGET_EMAIL,
      replyTo: record.email || undefined,
      subject: `KDC Catering Quote ${record.id}: ${record.fullName} (${record.eventDate || 'Upcoming'})`,
      text: textBody,
      html: htmlBody,
    });
    return true;
  } catch (err) {
    console.error('[Email Dispatch Error]', err instanceof Error ? err.message : 'SMTP failure');
    return false;
  }
}

async function sendOptionalWhatsAppCloudReminder(reminder: ScheduledCallbackReminder): Promise<boolean> {
  const token = process.env.WHATSAPP_CLOUD_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const recipient = process.env.WHATSAPP_RECIPIENT?.trim() || '918686865943';

  if (!token || !phoneNumberId) {
    return false;
  }

  const heading =
    reminder.kind === 'day_beginning'
      ? 'Morning Callback Reminder (Today)'
      : '10-Min Heads-Up: Callback Due Shortly';

  const body =
    `*Kanaka Durga Caterers — ${heading}*\n` +
    `• Ref ID: ${reminder.quoteId}\n` +
    `• Client: ${reminder.fullName} (+91 ${reminder.mobileNumber})\n` +
    `• Slot: ${reminder.callbackDate} | ${reminder.callbackTime}\n` +
    `• Event: ${reminder.occasion} (${reminder.eventDate || 'TBD'}) • ${reminder.guestCount} Guests\n` +
    (reminder.selectedDishes.length > 0
      ? `• Items (${reminder.selectedDishes.length}): ${reminder.selectedDishes.slice(0, 12).join(', ')}`
      : '');

  try {
    const res = await fetch(`https://graph.facebook.com/v20.0/${encodeURIComponent(phoneNumberId)}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: recipient.replace(/\D/g, ''),
        type: 'text',
        text: { body },
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function dispatchCallbackReminder(reminder: ScheduledCallbackReminder): Promise<boolean> {
  const smtp = createSmtpTransport();
  let emailSent = false;

  const isDayStart = reminder.kind === 'day_beginning';
  const titleBadge = isDayStart
    ? 'Day-Beginning Callback Reminder'
    : '10-Minute Heads-Up: Callback Due Shortly';

  const plainBody = [
    `Kanaka Durga Caterers — ${titleBadge}`,
    `--------------------------------------------------`,
    `Quote Reference: ${reminder.quoteId}`,
    `Client Name: ${reminder.fullName}`,
    `Client Mobile: +91 ${reminder.mobileNumber}`,
    `Scheduled Date: ${reminder.callbackDate}`,
    `Preferred Call Slot: ${reminder.callbackTime}`,
    `Occasion: ${reminder.occasion} (${reminder.eventDate || 'TBD'})`,
    `Expected Guests: ${reminder.guestCount}`,
    `Venue: ${reminder.location || 'Not specified'}`,
    `Selected Items (${reminder.selectedDishes.length}): ${
      reminder.selectedDishes.join(', ') || 'None specified'
    }`,
  ].join('\n');

  if (smtp) {
    const htmlBody = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #d4af37;border-radius:12px;overflow:hidden;color:#1f1a14;">
        <div style="background:#141210;color:#f7f1e5;padding:16px 22px;border-bottom:2px solid #d4af37;">
          <p style="margin:0;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#e5c158;font-weight:bold;">${escapeHtml(titleBadge)}</p>
          <h2 style="margin:4px 0 0;font-size:20px;color:#ffffff;">Callback for ${escapeHtml(reminder.fullName)}</h2>
        </div>
        <div style="padding:18px 22px;background:#faf8f5;font-size:14px;">
          <p style="margin:0 0 12px;">
            ${
              isDayStart
                ? `Good morning! You have a scheduled quote callback today (<strong>${escapeHtml(
                    reminder.callbackDate
                  )}</strong>) during <strong>${escapeHtml(reminder.callbackTime)}</strong>.`
                : `Heads up! Your scheduled callback with <strong>${escapeHtml(
                    reminder.fullName
                  )}</strong> begins in 10 minutes (<strong>${escapeHtml(
                    reminder.callbackTime
                  )}</strong>).`
            }
          </p>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:5px 0;color:#6b5e4d;width:150px;">Reference ID</td><td style="padding:5px 0;font-weight:bold;">${escapeHtml(reminder.quoteId)}</td></tr>
            <tr><td style="padding:5px 0;color:#6b5e4d;">Phone Number</td><td style="padding:5px 0;font-weight:bold;">+91 ${escapeHtml(reminder.mobileNumber)}</td></tr>
            <tr><td style="padding:5px 0;color:#6b5e4d;">Event</td><td style="padding:5px 0;">${escapeHtml(reminder.occasion)} (${escapeHtml(reminder.eventDate || 'TBD')})</td></tr>
            <tr><td style="padding:5px 0;color:#6b5e4d;">Guests</td><td style="padding:5px 0;">${escapeHtml(String(reminder.guestCount))}</td></tr>
            <tr><td style="padding:5px 0;color:#6b5e4d;">Location</td><td style="padding:5px 0;">${escapeHtml(reminder.location || 'Not specified')}</td></tr>
          </table>
          ${
            reminder.selectedDishes.length > 0
              ? `<div style="margin-top:12px;padding:10px 12px;background:#ffffff;border:1px solid #e6dcc8;border-radius:8px;">
                  <strong style="color:#8e6518;">Selected Items (${reminder.selectedDishes.length})</strong>
                  <p style="margin:6px 0 0;font-size:13px;">${escapeHtml(
                    reminder.selectedDishes.join(', ')
                  )}</p>
                </div>`
              : ''
          }
        </div>
      </div>
    `;

    try {
      await smtp.transporter.sendMail({
        from: process.env.SMTP_FROM?.trim() || smtp.user,
        to: TARGET_EMAIL,
        subject: `[${titleBadge}] ${reminder.fullName} (${reminder.callbackTime}) — ${reminder.quoteId}`,
        text: plainBody,
        html: htmlBody,
      });
      emailSent = true;
    } catch (err) {
      console.error('[Callback Reminder Email Error]', err instanceof Error ? err.message : 'SMTP error');
    }
  }

  const waSent = await sendOptionalWhatsAppCloudReminder(reminder);
  console.log(
    `[Callback Reminder Triggered] ${reminder.id} (${titleBadge}) -> Email: ${emailSent}, WhatsApp API: ${waSent}`
  );
  return emailSent || waSent;
}

async function processDueReminders(): Promise<void> {
  if (isProcessingReminders) return;
  isProcessingReminders = true;
  try {
    const now = Date.now();
    let changed = false;
    for (const reminder of scheduledRemindersStore) {
      if (reminder.status === 'pending' && reminder.triggerAtUtcMs <= now) {
        await dispatchCallbackReminder(reminder);
        reminder.status = 'sent';
        reminder.sentAt = new Date().toISOString();
        changed = true;
      }
    }
    if (changed) {
      savePersistedReminders();
    }
  } finally {
    isProcessingReminders = false;
  }
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    caterer: 'Kanaka Durga Caterers Guntur',
    targetEmail: TARGET_EMAIL,
    quotesCount: savedQuotes.length,
    pendingRemindersCount: scheduledRemindersStore.filter(r => r.status === 'pending').length,
    smtpConfigured: Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS),
    whatsappCloudConfigured: Boolean(
      process.env.WHATSAPP_CLOUD_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID
    ),
    mongoConfigured: isMongoConfigured(),
    botShield: 'active',
  });
});

app.get('/api/reverse-geocode', async (req: Request, res: Response) => {
  const latNum = Number(req.query.lat);
  const lonNum = Number(req.query.lon);

  if (
    !Number.isFinite(latNum) ||
    !Number.isFinite(lonNum) ||
    latNum < -90 ||
    latNum > 90 ||
    lonNum < -180 ||
    lonNum > 180
  ) {
    return res.status(400).json({ error: 'Valid latitude and longitude are required' });
  }

  try {
    const nominatimUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
      latNum.toFixed(6)
    )}&lon=${encodeURIComponent(lonNum.toFixed(6))}&zoom=18&addressdetails=1&accept-language=en`;

    const nomRes = await fetch(nominatimUrl, {
      headers: {
        'User-Agent': 'KanakaDurgaCaterers/1.0 (kanakadurgacaterings@gmail.com)',
        Accept: 'application/json',
      },
    });

    if (nomRes.ok) {
      const data = (await nomRes.json()) as {
        display_name?: string;
        address?: Record<string, string | undefined>;
      };
      const addr = data.address || {};
      const streetParts = [addr.house_number, addr.road || addr.pedestrian || addr.residential].filter(Boolean);
      const areaParts = [
        addr.amenity || addr.building,
        streetParts.join(' '),
        addr.neighbourhood || addr.suburb || addr.quarter || addr.village || addr.town,
        addr.city || addr.state_district || addr.county,
        addr.state,
        addr.postcode,
      ]
        .map(v => (typeof v === 'string' ? v.trim() : ''))
        .filter(Boolean);

      const deduped = areaParts.filter((part, idx, arr) => arr.indexOf(part) === idx);
      const formatted = deduped.join(', ') || data.display_name || '';

      if (formatted) {
        return res.json({ address: formatted, source: 'nominatim' });
      }
    }
  } catch (err) {
    console.warn('[Nominatim Geocode Fallback]', err instanceof Error ? err.message : 'Request failed');
  }

  try {
    const bdcUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
      latNum.toFixed(6)
    )}&longitude=${encodeURIComponent(lonNum.toFixed(6))}&localityLanguage=en`;

    const bdcRes = await fetch(bdcUrl, { headers: { Accept: 'application/json' } });
    if (bdcRes.ok) {
      const bdc = (await bdcRes.json()) as {
        locality?: string;
        city?: string;
        principalSubdivision?: string;
        postcode?: string;
        countryName?: string;
      };
      const parts = [
        bdc.locality,
        bdc.city && bdc.city !== bdc.locality ? bdc.city : '',
        bdc.principalSubdivision,
        bdc.postcode,
      ]
        .map(v => (typeof v === 'string' ? v.trim() : ''))
        .filter(Boolean);

      if (parts.length > 0) {
        return res.json({ address: parts.join(', '), source: 'bigdatacloud' });
      }
    }
  } catch (err) {
    console.warn('[BigDataCloud Geocode Fallback]', err instanceof Error ? err.message : 'Request failed');
  }

  return res.json({
    address: `GPS: ${latNum.toFixed(5)}, ${lonNum.toFixed(5)}`,
    source: 'coordinates',
  });
});

app.get('/api/quote/:quoteId/calendar.ics', (req: Request, res: Response) => {
  const quoteId = String(req.params.quoteId || '').trim();
  if (!/^KDC-(?:EXP-)?\d{6}-\d{4}$/.test(quoteId)) {
    return res.status(400).send('Invalid quote reference ID');
  }

  const quote = savedQuotes.find(q => q.id === quoteId);
  const matchingReminders = scheduledRemindersStore.filter(r => r.quoteId === quoteId);

  const callbackDate = quote?.callbackDate || matchingReminders[0]?.callbackDate;
  const callbackTime = quote?.callbackTime || matchingReminders[0]?.callbackTime || '09:00 AM - 10:00 AM';

  if (!callbackDate || !isValidIsoDate(callbackDate)) {
    return res.status(404).send('No scheduled callback date found for this quote');
  }

  const startMinutes = parseSlotStartMinutesIST(callbackTime);
  const endMinutes = Math.min(23 * 60 + 59, startMinutes + 60);

  const startUtc = new Date(istDateMinutesToUtcMs(callbackDate, startMinutes));
  const endUtc = new Date(istDateMinutesToUtcMs(callbackDate, endMinutes));
  const dayStartUtc = new Date(istDateMinutesToUtcMs(callbackDate, 7 * 60));

  const formatIcsUtc = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

  const clientName = quote?.fullName || matchingReminders[0]?.fullName || 'Client';
  const phone = quote?.mobileNumber || matchingReminders[0]?.mobileNumber || '';
  const dishes = quote?.selectedDishes || matchingReminders[0]?.selectedDishes || [];

  const summary = `KDC Callback: ${clientName} (+91 ${phone})`;
  const description = [
    `Quote Ref: ${quoteId}`,
    `Client: ${clientName} (+91 ${phone})`,
    `Call Window: ${callbackTime}`,
    `Event: ${quote?.occasion || ''} (${quote?.eventDate || 'TBD'})`,
    dishes.length > 0 ? `Selected Items: ${dishes.join(', ')}` : '',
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
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(`Day-Beginning Reminder: Callback scheduled today (${callbackTime}) for ${clientName}`)}`,
    `TRIGGER;VALUE=DATE-TIME:${formatIcsUtc(dayStartUtc)}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(`10-Min Heads-Up: Callback slot starts in 10 minutes (${callbackTime}) for ${clientName}`)}`,
    'TRIGGER:-PT10M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${quoteId}-callback-reminders.ics"`);
  return res.send(icsLines);
});

// Public read access to enquiries is strictly disallowed
app.get('/api/quote', (_req: Request, res: Response) => {
  return res.status(405).json({ success: false, error: 'Method not allowed' });
});

app.post('/api/quote', async (req: Request, res: Response) => {
  const clientIp = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const {
    quoteId: clientQuoteId,
    source: rawSource,
    channel: rawChannel,
    fullName,
    mobileNumber,
    email,
    occasion,
    eventDate,
    cateringStyle,
    guestCount,
    location,
    callbackDate,
    callbackTime,
    specialNotes,
    selectedDishes,
    botProtection,
  } = (req.body || {}) as QuotePayload & {
    source?: string;
    channel?: string;
    botProtection?: BotProtectionPayload;
  };

  const channel = sanitizeChannel(rawChannel);
  const isDirectChannelLog = channel === 'whatsapp' || channel === 'email';

  // Rate Limiting: Minimum 3s for form submits, 1s for direct channel logs to avoid dropping quick clicks
  const lastIpRequest = ipRequestTimestamps.get(clientIp);
  const minIntervalMs = isDirectChannelLog ? 800 : 3000;
  if (lastIpRequest && now - lastIpRequest < minIntervalMs) {
    console.warn(`[Bot Shield Blocked] Rate limit exceeded from IP: ${clientIp}`);
    return res.status(429).json({
      success: false,
      error: 'Too many requests. Please wait a few seconds before trying again.',
    });
  }
  ipRequestTimestamps.set(clientIp, now);

  // 1. Honeypot Verification
  if (botProtection?.honeypot && botProtection.honeypot.trim().length > 0) {
    console.warn(`[Bot Shield Blocked] Honeypot trap triggered by IP: ${clientIp}`);
    return res.status(400).json({
      success: false,
      error: 'Bot protection alert: submission rejected.',
    });
  }

  // 2. Submission Speed Check (applied strictly to full form submits)
  if (!isDirectChannelLog && typeof botProtection?.timeSpentMs === 'number' && botProtection.timeSpentMs < 1000) {
    console.warn(
      `[Bot Shield Blocked] Instant submission detected (${botProtection.timeSpentMs}ms) from IP: ${clientIp}`
    );
    return res.status(400).json({
      success: false,
      error: 'Bot protection alert: submission occurred unnaturally fast.',
    });
  }

  const sanitizedDishes = Array.isArray(selectedDishes)
    ? selectedDishes
        .filter((d): d is string => typeof d === 'string')
        .map(d => d.trim())
        .filter(d => d.length > 0 && d.length <= 200)
        .slice(0, 500)
    : [];

  // 3. Spam Pattern & Content Check
  const spamKeywordsRegex =
    /(https?:\/\/|www\.|\.com\/|\.ru|\.xyz|casino|viagra|cryptocurrency|telegram:|bit\.ly)/i;
  if (
    spamKeywordsRegex.test(typeof fullName === 'string' ? fullName : '') ||
    spamKeywordsRegex.test(typeof specialNotes === 'string' ? specialNotes : '') ||
    spamKeywordsRegex.test(typeof location === 'string' ? location : '') ||
    sanitizedDishes.some(d => spamKeywordsRegex.test(d))
  ) {
    console.warn(`[Bot Shield Blocked] Spam promo content detected from IP: ${clientIp}`);
    return res.status(400).json({
      success: false,
      error: 'Promotional submissions or external links are prohibited.',
    });
  }

  // 4. Repeated Digits Phone Validation
  const rawDigits = typeof mobileNumber === 'string' ? mobileNumber.replace(/\D/g, '') : '';
  if (
    rawDigits.length === 10 &&
    (/^(\d)\1{9}$/.test(rawDigits) || rawDigits === '1234567890' || rawDigits === '9876543210')
  ) {
    return res.status(400).json({
      success: false,
      error: 'Please enter a genuine 10-digit mobile number.',
    });
  }

  if (!isDirectChannelLog && (!fullName || !mobileNumber)) {
    return res.status(400).json({
      success: false,
      error: 'Full Name and Mobile Number are required',
    });
  }

  const safeClientQuoteId = sanitizeQuoteId(clientQuoteId);
  const quoteId =
    safeClientQuoteId ||
    `KDC-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

  const source = sanitizeSource(rawSource, quoteId);
  const cleanCallbackDate = typeof callbackDate === 'string' ? callbackDate.trim() : '';
  const cleanCallbackTime =
    typeof callbackTime === 'string' && callbackTime.trim()
      ? callbackTime.trim()
      : 'Immediate / Any Time';

  const recordBase = {
    id: quoteId,
    quoteId,
    source,
    channel,
    fullName: sanitizeString(fullName, 120, isDirectChannelLog ? 'WhatsApp / Email Visitor' : ''),
    mobileNumber: sanitizeString(mobileNumber, 20, ''),
    email: sanitizeString(email, 160, ''),
    occasion: sanitizeString(occasion, 140, 'Not specified'),
    eventDate: sanitizeString(eventDate, 30, ''),
    cateringStyle: sanitizeString(cateringStyle, 80, 'Pure Vegetarian'),
    guestCount: sanitizeString(String(guestCount || '100'), 20, '100'),
    location: sanitizeString(location, 260, ''),
    callbackDate: cleanCallbackDate,
    callbackTime: cleanCallbackTime,
    specialNotes: sanitizeString(specialNotes, 1500, ''),
    selectedDishes: sanitizedDishes,
    createdAt: new Date().toISOString(),
  };

  // Schedule 2 future-day callback reminders if callbackDate is strictly on a future day (not today)
  const todayIST = getTodayIST();
  const createdRemindersSummary: Array<{
    kind: ReminderKind;
    label: string;
    timeLabel: string;
    date: string;
  }> = [];

  if (
    !isDirectChannelLog &&
    cleanCallbackDate &&
    isValidIsoDate(cleanCallbackDate) &&
    cleanCallbackDate > todayIST
  ) {
    const startMinutes = parseSlotStartMinutesIST(cleanCallbackTime);
    const dayBeginningMinutes = 7 * 60; // 07:00 AM IST
    const priorMinutes = Math.max(0, startMinutes - 10); // 10 minutes prior to slot start

    const remDayBeginMs = istDateMinutesToUtcMs(cleanCallbackDate, dayBeginningMinutes);
    const remPriorMs = istDateMinutesToUtcMs(cleanCallbackDate, priorMinutes);

    const newReminders: ScheduledCallbackReminder[] = [
      {
        id: `${quoteId}-DAY-BEGIN`,
        quoteId,
        kind: 'day_beginning',
        label: 'Day-Beginning Reminder',
        callbackDate: cleanCallbackDate,
        callbackTime: cleanCallbackTime,
        timeLabel: formatMinutesIST(dayBeginningMinutes),
        triggerIso: new Date(remDayBeginMs).toISOString(),
        triggerAtUtcMs: remDayBeginMs,
        status: 'pending',
        fullName: recordBase.fullName,
        mobileNumber: recordBase.mobileNumber,
        occasion: recordBase.occasion,
        eventDate: recordBase.eventDate,
        guestCount: recordBase.guestCount,
        location: recordBase.location,
        selectedDishes: sanitizedDishes,
      },
      {
        id: `${quoteId}-10MIN-PRIOR`,
        quoteId,
        kind: 'ten_min_prior',
        label: '10-Min Prior Heads-Up',
        callbackDate: cleanCallbackDate,
        callbackTime: cleanCallbackTime,
        timeLabel: formatMinutesIST(priorMinutes),
        triggerIso: new Date(remPriorMs).toISOString(),
        triggerAtUtcMs: remPriorMs,
        status: 'pending',
        fullName: recordBase.fullName,
        mobileNumber: recordBase.mobileNumber,
        occasion: recordBase.occasion,
        eventDate: recordBase.eventDate,
        guestCount: recordBase.guestCount,
        location: recordBase.location,
        selectedDishes: sanitizedDishes,
      },
    ];

    scheduledRemindersStore.push(...newReminders);
    savePersistedReminders();

    for (const r of newReminders) {
      createdRemindersSummary.push({
        kind: r.kind,
        label: r.label,
        timeLabel: r.timeLabel,
        date: r.callbackDate,
      });
    }
  }

  const emailDispatched = !isDirectChannelLog
    ? await sendQuoteNotificationEmail({
        ...recordBase,
        scheduledReminders: createdRemindersSummary,
      })
    : false;

  let dbSaved = false;
  try {
    const dbRes = await upsertEnquiryInDb({ ...recordBase, emailDispatched });
    dbSaved = dbRes.saved;
  } catch (err) {
    console.error('[MongoDB Save Error]', err instanceof Error ? err.message : 'Database write failed');
  }

  const record = {
    ...recordBase,
    emailDispatched,
    dbSaved,
    scheduledReminders: createdRemindersSummary,
  };

  if (!isDirectChannelLog) {
    savedQuotes.unshift(record);
  }

  console.log(
    `[Quote Notification] (${channel.toUpperCase()}) ${quoteId} -> ${TARGET_EMAIL} (SMTP: ${emailDispatched}, MongoDB: ${dbSaved})`
  );

  return res.status(201).json({
    success: true,
    message: emailDispatched
      ? `Quote registered and emailed to ${TARGET_EMAIL}`
      : `Quote registered successfully for ${TARGET_EMAIL}`,
    quoteId,
    channel,
    targetEmail: TARGET_EMAIL,
    emailDispatched,
    dbSaved,
    scheduledReminders: createdRemindersSummary,
  });
});

// --- Protected Owner-Only Admin Endpoints (Bearer token verified on every route) ---
function requireOwnerAuth(req: Request, res: Response): boolean {
  const token = extractBearerToken(req.headers.authorization);
  if (!token || !verifyOwnerToken(token)) {
    res.status(401).json({ success: false, error: 'Unauthorized: Owner sign-in required.' });
    return false;
  }
  return true;
}

app.get('/api/admin/status', async (req: Request, res: Response) => {
  try {
    const status = await getAdminAuthStatus(req.headers.authorization);
    return res.json(status);
  } catch (err) {
    console.error('[Admin Status Error]', err instanceof Error ? err.message : 'Error');
    return res.status(500).json({ error: 'Unable to check admin status.' });
  }
});

app.post('/api/admin/setup', async (req: Request, res: Response) => {
  const clientIp = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(`setup:${clientIp}`, 5, 60_000)) {
    return res.status(429).json({ success: false, error: 'Too many attempts. Please wait a minute.' });
  }
  try {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const result = await claimFirstRunOwnerPassword(password);
    if (!result.ok) {
      return res.status(result.status).json({ success: false, error: result.error });
    }
    return res.status(result.status).json({ success: true, token: result.token });
  } catch (err) {
    console.error('[Admin Setup Error]', err instanceof Error ? err.message : 'Error');
    return res.status(500).json({ success: false, error: 'Unable to complete owner setup.' });
  }
});

app.post('/api/admin/login', async (req: Request, res: Response) => {
  const clientIp = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(`login:${clientIp}`, 8, 60_000)) {
    return res.status(429).json({ success: false, error: 'Too many sign-in attempts. Please wait a minute.' });
  }
  try {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const result = await verifyOwnerLoginPassword(password);
    if (!result.ok) {
      return res.status(result.status).json({ success: false, error: result.error });
    }
    return res.status(result.status).json({ success: true, token: result.token });
  } catch (err) {
    console.error('[Admin Login Error]', err instanceof Error ? err.message : 'Error');
    return res.status(500).json({ success: false, error: 'Unable to sign in.' });
  }
});

app.get('/api/admin/enquiries', async (req: Request, res: Response) => {
  if (!requireOwnerAuth(req, res)) return;
  try {
    const conn = await connectMongo();
    if (!conn) {
      return res.status(503).json({ success: false, error: 'MongoDB is not configured yet.' });
    }

    const rawTable =
      typeof req.query.table === 'string'
        ? req.query.table.trim().toLowerCase()
        : typeof req.query.source === 'string'
        ? req.query.source.trim().toLowerCase()
        : 'catering';
    const table: 'catering' | 'export' =
      ALLOWED_SOURCES.includes(rawTable) && rawTable === 'export' ? 'export' : 'catering';
    const Model = getEnquiryModel(table);

    const filter: Record<string, unknown> = {};
    const statusParam = typeof req.query.status === 'string' ? req.query.status.trim().toLowerCase() : 'all';
    if (statusParam !== 'all' && ALLOWED_STATUSES.includes(statusParam)) {
      filter.orderStatus = statusParam;
    }

    const channelParam = typeof req.query.channel === 'string' ? req.query.channel.trim().toLowerCase() : 'all';
    if (channelParam !== 'all' && ALLOWED_CHANNELS.includes(channelParam)) {
      filter.channelsUsed = channelParam;
    }

    const paymentParam = typeof req.query.payment === 'string' ? req.query.payment.trim().toLowerCase() : 'all';
    if (paymentParam === 'paid') {
      filter.paymentMade = true;
    } else if (paymentParam === 'unpaid') {
      filter.paymentMade = { $ne: true };
    }

    const searchParam = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 80) : '';
    if (searchParam) {
      const rx = new RegExp(escapeRegExp(searchParam), 'i');
      filter.$or =
        table === 'export'
          ? [
              { quoteId: rx },
              { fullName: rx },
              { mobileNumber: rx },
              { email: rx },
              { destination: rx },
              { exportItems: rx },
            ]
          : [
              { quoteId: rx },
              { fullName: rx },
              { mobileNumber: rx },
              { email: rx },
              { location: rx },
              { occasion: rx },
              { selectedDishes: rx },
            ];
    }

    const [enquiries, cateringStats, exportStats] = await Promise.all([
      Model.find(filter).sort({ createdAt: -1 }).limit(150).lean(),
      getTableStats(CateringEnquiry),
      getTableStats(ExportEnquiry),
    ]);

    return res.json({
      success: true,
      table,
      stats: table === 'export' ? exportStats : cateringStats,
      cateringStats,
      exportStats,
      enquiries,
    });
  } catch (err) {
    console.error('[Admin List Error]', err instanceof Error ? err.message : 'Error');
    return res.status(500).json({ success: false, error: 'Failed to load enquiries.' });
  }
});

app.patch('/api/admin/enquiries/:quoteId', async (req: Request, res: Response) => {
  if (!requireOwnerAuth(req, res)) return;
  const safeQuoteId = sanitizeQuoteId(String(req.params.quoteId || ''));
  if (!safeQuoteId) {
    return res.status(400).json({ success: false, error: 'Invalid quote ID.' });
  }

  try {
    const conn = await connectMongo();
    if (!conn) {
      return res.status(503).json({ success: false, error: 'MongoDB is not configured yet.' });
    }

    const rawTable = typeof req.query.table === 'string' ? req.query.table.trim().toLowerCase() : '';
    const Model = ALLOWED_SOURCES.includes(rawTable)
      ? getEnquiryModel(rawTable)
      : getEnquiryModelByQuoteId(safeQuoteId);

    const update: Record<string, unknown> = {};
    if (typeof req.body?.isConverted === 'boolean') {
      update.isConverted = req.body.isConverted;
      update.convertedAt = req.body.isConverted ? new Date() : null;
      if (req.body.isConverted && req.body?.orderStatus === undefined) {
        update.orderStatus = 'converted';
      } else if (!req.body.isConverted && req.body?.orderStatus === undefined) {
        update.orderStatus = 'contacted';
      }
    }

    if (typeof req.body?.orderStatus === 'string') {
      const nextStatus = req.body.orderStatus.trim().toLowerCase();
      if (!ALLOWED_STATUSES.includes(nextStatus)) {
        return res.status(400).json({ success: false, error: 'Invalid order status.' });
      }
      update.orderStatus = nextStatus;
      update.isConverted = nextStatus === 'converted';
      update.convertedAt = nextStatus === 'converted' ? new Date() : null;
    }

    if (typeof req.body?.adminNotes === 'string') {
      update.adminNotes = req.body.adminNotes.trim().slice(0, 2000);
    }

    if (typeof req.body?.paymentMade === 'boolean') {
      update.paymentMade = req.body.paymentMade;
      update.paidAt = req.body.paymentMade ? new Date() : null;
    }

    if (Object.keys(update).length === 0) {
      return res.status(400).json({ success: false, error: 'No valid fields to update.' });
    }

    const updated = await Model.findOneAndUpdate(
      { quoteId: safeQuoteId },
      { $set: update },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ success: false, error: 'Enquiry not found.' });
    }

    return res.json({ success: true, enquiry: updated });
  } catch (err) {
    console.error('[Admin Update Error]', err instanceof Error ? err.message : 'Error');
    return res.status(500).json({ success: false, error: 'Failed to update enquiry.' });
  }
});

app.delete('/api/admin/enquiries/:quoteId', async (req: Request, res: Response) => {
  if (!requireOwnerAuth(req, res)) return;
  const safeQuoteId = sanitizeQuoteId(String(req.params.quoteId || ''));
  if (!safeQuoteId) {
    return res.status(400).json({ success: false, error: 'Invalid quote ID.' });
  }

  try {
    const conn = await connectMongo();
    if (!conn) {
      return res.status(503).json({ success: false, error: 'MongoDB is not configured yet.' });
    }

    const rawTable = typeof req.query.table === 'string' ? req.query.table.trim().toLowerCase() : '';
    const Model = ALLOWED_SOURCES.includes(rawTable)
      ? getEnquiryModel(rawTable)
      : getEnquiryModelByQuoteId(safeQuoteId);

    const deleted = await Model.findOneAndDelete({ quoteId: safeQuoteId }).lean();
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Enquiry not found.' });
    }

    return res.json({ success: true, quoteId: safeQuoteId });
  } catch (err) {
    console.error('[Admin Delete Error]', err instanceof Error ? err.message : 'Error');
    return res.status(500).json({ success: false, error: 'Failed to delete enquiry.' });
  }
});

// Serve frontend in production or through Vite in development
async function startServer() {
  const staticAssetOptions = {
    maxAge: '7d',
    etag: true,
    lastModified: true,
    setHeaders: (res: Response, filePath: string) => {
      if (/\.(webp|jpg|jpeg|png|svg|woff2)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=2592000');
      }
    },
  };

  if (process.env.NODE_ENV === 'production') {
    app.use('/assets', express.static(path.resolve(__dirname, 'dist', 'assets'), staticAssetOptions));
    app.use(express.static(path.resolve(__dirname, 'dist'), { maxAge: '1h' }));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    app.use('/assets', express.static(path.resolve(__dirname, 'public', 'assets'), staticAssetOptions));
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  // Run reminder scheduler immediately and every 30 seconds
  setInterval(() => {
    void processDueReminders();
  }, 30_000);
  void processDueReminders();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kanaka Durga Caterers server active on port ${PORT}`);
  });
}

startServer();
