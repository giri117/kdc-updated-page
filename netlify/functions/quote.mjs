import nodemailer from 'nodemailer';
import {
  sanitizeChannel,
  sanitizeDishes,
  sanitizeQuoteId,
  sanitizeSource,
  sanitizeString,
  upsertEnquiryInDb,
} from '../../server/mongo.mjs';

const DEFAULT_TARGET_EMAIL = 'kanakadurgacaterings@gmail.com';
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function getTodayIST() {
  return new Date(Date.now() + IST_OFFSET_MS).toISOString().slice(0, 10);
}

function isValidIsoDate(dateStr) {
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

function parseSlotStartMinutesIST(callbackTime) {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(String(callbackTime || '').trim());
  if (!match) return 9 * 60;
  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const meridiem = match[3].toUpperCase();
  if (meridiem === 'PM' && hour !== 12) hour += 12;
  if (meridiem === 'AM' && hour === 12) hour = 0;
  return hour * 60 + minute;
}

function formatMinutesIST(totalMinutes) {
  const clamped = Math.max(0, Math.min(23 * 60 + 59, totalMinutes));
  const hour24 = Math.floor(clamped / 60);
  const minute = clamped % 60;
  const meridiem = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${String(hour12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${meridiem} IST`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createSmtpTransport() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT || '587');

  if (!host || !user || !pass) return null;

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

async function sendQuoteEmail(record, targetEmail) {
  const smtp = createSmtpTransport();
  if (!smtp) return false;

  const dishes = Array.isArray(record.selectedDishes) ? record.selectedDishes : [];
  const plainDishes =
    dishes.length > 0
      ? dishes.map((item, idx) => `  ${idx + 1}. ${item}`).join('\n')
      : '  None selected specifically';

  const remindersText =
    record.scheduledReminders.length > 0
      ? `\nScheduled Callback Reminders (${record.callbackDate}):\n` +
        record.scheduledReminders.map((r) => `  - ${r.label}: ${r.timeLabel}`).join('\n') +
        '\n'
      : '';

  const textBody = [
    `Kanaka Durga Caterers - New Quote Request (${record.id})`,
    `--------------------------------------------------`,
    `Channel: ${record.channel.toUpperCase()}`,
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
          .map((item) => `<li style="margin:4px 0;">${escapeHtml(item)}</li>`)
          .join('')}</ol>`
      : '<p style="margin:6px 0 0;color:#666;">None selected specifically</p>';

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
      to: targetEmail,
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

export default async (request) => {
  if (request.method !== 'POST') {
    return jsonResponse({ success: false, error: 'Method not allowed' }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ success: false, error: 'Invalid JSON payload' }, 400);
  }

  const targetEmail = process.env.QUOTE_RECIPIENT_EMAIL?.trim() || DEFAULT_TARGET_EMAIL;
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
  } = body || {};

  const channel = sanitizeChannel(rawChannel);
  const isDirectChannelLog = channel === 'whatsapp' || channel === 'email';

  if (botProtection?.honeypot && String(botProtection.honeypot).trim().length > 0) {
    return jsonResponse({ success: false, error: 'Bot protection alert: submission rejected.' }, 400);
  }

  if (
    !isDirectChannelLog &&
    typeof botProtection?.timeSpentMs === 'number' &&
    botProtection.timeSpentMs < 1000
  ) {
    return jsonResponse(
      { success: false, error: 'Bot protection alert: submission occurred unnaturally fast.' },
      400
    );
  }

  const sanitizedDishes = sanitizeDishes(selectedDishes);

  const spamKeywordsRegex =
    /(https?:\/\/|www\.|\.com\/|\.ru|\.xyz|casino|viagra|cryptocurrency|telegram:|bit\.ly)/i;
  if (
    spamKeywordsRegex.test(typeof fullName === 'string' ? fullName : '') ||
    spamKeywordsRegex.test(typeof specialNotes === 'string' ? specialNotes : '') ||
    spamKeywordsRegex.test(typeof location === 'string' ? location : '') ||
    sanitizedDishes.some((d) => spamKeywordsRegex.test(d))
  ) {
    return jsonResponse(
      { success: false, error: 'Promotional submissions or external links are prohibited.' },
      400
    );
  }

  const rawDigits = typeof mobileNumber === 'string' ? mobileNumber.replace(/\D/g, '') : '';
  if (
    rawDigits.length === 10 &&
    (/^(\d)\1{9}$/.test(rawDigits) || rawDigits === '1234567890' || rawDigits === '9876543210')
  ) {
    return jsonResponse(
      { success: false, error: 'Please enter a genuine 10-digit mobile number.' },
      400
    );
  }

  if (!isDirectChannelLog && (!fullName || !mobileNumber)) {
    return jsonResponse({ success: false, error: 'Full Name and Mobile Number are required' }, 400);
  }

  const now = new Date();
  const safeClientQuoteId = sanitizeQuoteId(clientQuoteId);
  const quoteId =
    safeClientQuoteId ||
    `KDC-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

  const source = sanitizeSource(rawSource, quoteId);
  const cleanCallbackDate = typeof callbackDate === 'string' ? callbackDate.trim() : '';
  const cleanCallbackTime =
    typeof callbackTime === 'string' && callbackTime.trim()
      ? callbackTime.trim()
      : 'Immediate / Any Time';

  const scheduledReminders = [];
  if (
    !isDirectChannelLog &&
    cleanCallbackDate &&
    isValidIsoDate(cleanCallbackDate) &&
    cleanCallbackDate > getTodayIST()
  ) {
    const startMinutes = parseSlotStartMinutesIST(cleanCallbackTime);
    scheduledReminders.push(
      {
        kind: 'day_beginning',
        label: 'Day-Beginning Reminder',
        timeLabel: formatMinutesIST(7 * 60),
        date: cleanCallbackDate,
      },
      {
        kind: 'ten_min_prior',
        label: '10-Min Prior Heads-Up',
        timeLabel: formatMinutesIST(Math.max(0, startMinutes - 10)),
        date: cleanCallbackDate,
      }
    );
  }

  const record = {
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
    createdAt: now.toISOString(),
    scheduledReminders,
  };

  const emailDispatched = !isDirectChannelLog ? await sendQuoteEmail(record, targetEmail) : false;

  let dbSaved = false;
  try {
    const dbRes = await upsertEnquiryInDb({ ...record, emailDispatched });
    dbSaved = dbRes.saved;
  } catch (err) {
    console.error('[MongoDB Save Error]', err instanceof Error ? err.message : 'Database write failed');
  }

  return jsonResponse(
    {
      success: true,
      message: emailDispatched
        ? `Quote registered and emailed to ${targetEmail}`
        : `Quote registered successfully for ${targetEmail}`,
      quoteId,
      channel,
      targetEmail,
      emailDispatched,
      dbSaved,
      scheduledReminders,
    },
    201
  );
};
