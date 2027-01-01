import mongoose from 'mongoose';

const QUOTE_ID_REGEX = /^KDC-(?:EXP-)?\d{6}-\d{4}$/;
export const ALLOWED_CHANNELS = ['form', 'whatsapp', 'email'];
export const ALLOWED_SOURCES = ['catering', 'export'];
export const ALLOWED_STATUSES = ['new', 'contacted', 'converted', 'cancelled'];

const sharedEnquiryFields = {
  quoteId: {
    type: String,
    required: true,
    unique: true,
    index: true,
    trim: true,
    maxlength: 32,
  },
  channel: {
    type: String,
    enum: ALLOWED_CHANNELS,
    default: 'form',
  },
  channelsUsed: {
    type: [String],
    default: ['form'],
  },
  fullName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 120,
  },
  mobileNumber: {
    type: String,
    default: '',
    trim: true,
    maxlength: 20,
  },
  email: {
    type: String,
    default: '',
    trim: true,
    maxlength: 160,
  },
  specialNotes: {
    type: String,
    default: '',
    trim: true,
    maxlength: 1500,
  },
  isConverted: {
    type: Boolean,
    default: false,
    index: true,
  },
  orderStatus: {
    type: String,
    enum: ALLOWED_STATUSES,
    default: 'new',
    index: true,
  },
  convertedAt: {
    type: Date,
    default: null,
  },
  paymentMade: {
    type: Boolean,
    default: false,
    index: true,
  },
  paidAt: {
    type: Date,
    default: null,
  },
  adminNotes: {
    type: String,
    default: '',
    trim: true,
    maxlength: 2000,
  },
  emailDispatched: {
    type: Boolean,
    default: false,
  },
};

// Dedicated MongoDB collection (table): catering_enquiries
const CateringEnquirySchema = new mongoose.Schema(
  {
    ...sharedEnquiryFields,
    source: {
      type: String,
      default: 'catering',
      enum: ['catering'],
    },
    occasion: {
      type: String,
      default: 'Not specified',
      trim: true,
      maxlength: 140,
    },
    eventDate: {
      type: String,
      default: '',
      trim: true,
      maxlength: 30,
    },
    cateringStyle: {
      type: String,
      default: 'Pure Vegetarian',
      trim: true,
      maxlength: 80,
    },
    guestCount: {
      type: Number,
      default: 0,
      min: 0,
      max: 100000,
    },
    location: {
      type: String,
      default: '',
      trim: true,
      maxlength: 260,
    },
    callbackDate: {
      type: String,
      default: '',
      trim: true,
      maxlength: 30,
    },
    callbackTime: {
      type: String,
      default: 'Immediate / Any Time',
      trim: true,
      maxlength: 80,
    },
    selectedDishes: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
    collection: 'catering_enquiries',
  }
);

// Dedicated MongoDB collection (table): export_enquiries
const ExportEnquirySchema = new mongoose.Schema(
  {
    ...sharedEnquiryFields,
    source: {
      type: String,
      default: 'export',
      enum: ['export'],
    },
    inquiryDate: {
      type: String,
      default: '',
      trim: true,
      maxlength: 30,
    },
    destination: {
      type: String,
      default: '',
      trim: true,
      maxlength: 260,
    },
    itemCount: {
      type: Number,
      default: 0,
      min: 0,
      max: 1000,
    },
    exportItems: {
      type: [String],
      default: [],
    },
    preferredContactTime: {
      type: String,
      default: 'Immediate / Export Desk',
      trim: true,
      maxlength: 80,
    },
  },
  {
    timestamps: true,
    collection: 'export_enquiries',
  }
);

const AdminConfigSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    passwordHash: { type: String, required: true },
    claimedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
    collection: 'admin_config',
  }
);

export const CateringEnquiry =
  mongoose.models.CateringEnquiry ||
  mongoose.model('CateringEnquiry', CateringEnquirySchema);

export const ExportEnquiry =
  mongoose.models.ExportEnquiry ||
  mongoose.model('ExportEnquiry', ExportEnquirySchema);

export const AdminConfig =
  mongoose.models.AdminConfig || mongoose.model('AdminConfig', AdminConfigSchema);

export function getEnquiryModel(source) {
  return source === 'export' ? ExportEnquiry : CateringEnquiry;
}

export function getEnquiryModelByQuoteId(quoteId) {
  return String(quoteId || '').startsWith('KDC-EXP-')
    ? ExportEnquiry
    : CateringEnquiry;
}

export function isMongoConfigured() {
  const uri = process.env.MONGODB_URI?.trim();
  return Boolean(uri && (uri.startsWith('mongodb://') || uri.startsWith('mongodb+srv://')));
}

export async function connectMongo() {
  mongoose.set('bufferCommands', false);
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri || (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://'))) {
    return null;
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!globalThis.__kdcMongoPromise) {
    globalThis.__kdcMongoPromise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 6000,
        maxPoolSize: 5,
      })
      .then((m) => m.connection)
      .catch((err) => {
        globalThis.__kdcMongoPromise = null;
        throw err;
      });
  }

  return globalThis.__kdcMongoPromise;
}

export function sanitizeQuoteId(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return QUOTE_ID_REGEX.test(trimmed) ? trimmed : null;
}

export function sanitizeString(value, maxLen = 200, fallback = '') {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLen) : fallback;
}

export function sanitizeCount(value, max = 100000) {
  const parsed = Number.parseInt(String(value ?? '0'), 10);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return Math.min(max, parsed);
}

export function sanitizeChannel(value) {
  if (typeof value !== 'string') return 'form';
  const lower = value.trim().toLowerCase();
  return ALLOWED_CHANNELS.includes(lower) ? lower : 'form';
}

export function sanitizeSource(value, quoteId = '') {
  if (typeof value === 'string') {
    const lower = value.trim().toLowerCase();
    if (ALLOWED_SOURCES.includes(lower)) return lower;
  }
  return quoteId.startsWith('KDC-EXP-') ? 'export' : 'catering';
}

export function sanitizeDishes(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => typeof item === 'string')
    .map((item) => item.trim())
    .filter((item) => item.length > 0 && item.length <= 200)
    .slice(0, 500);
}

export function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function getTableStats(Model) {
  const [total, converted, paid, newCount] = await Promise.all([
    Model.countDocuments({}),
    Model.countDocuments({ isConverted: true }),
    Model.countDocuments({ paymentMade: true }),
    Model.countDocuments({ orderStatus: 'new' }),
  ]);
  return {
    total,
    converted,
    pending: total - converted,
    paid,
    unpaid: total - paid,
    newCount,
    conversionRate: total > 0 ? Math.round((converted / total) * 100) : 0,
  };
}

export async function upsertEnquiryInDb(record) {
  const conn = await connectMongo();
  if (!conn) {
    return { saved: false, reason: 'not_configured', doc: null, collection: null };
  }

  const safeQuoteId = sanitizeQuoteId(record.quoteId || record.id);
  if (!safeQuoteId) {
    return { saved: false, reason: 'invalid_quote_id', doc: null, collection: null };
  }

  const channel = sanitizeChannel(record.channel);
  const source = sanitizeSource(record.source, safeQuoteId);
  const items = sanitizeDishes(record.selectedDishes ?? record.exportItems);

  const sharedSet = {
    source,
    channel,
    fullName: sanitizeString(record.fullName, 120, 'Website Guest'),
    mobileNumber: sanitizeString(record.mobileNumber, 20, ''),
    email: sanitizeString(record.email, 160, ''),
    specialNotes: sanitizeString(record.specialNotes, 1500, ''),
  };

  if (record.emailDispatched === true) {
    sharedSet.emailDispatched = true;
  }

  const onInsert = {
    quoteId: safeQuoteId,
    isConverted: false,
    orderStatus: 'new',
    convertedAt: null,
    paymentMade: false,
    paidAt: null,
    adminNotes: '',
  };

  if (source === 'export') {
    const exportSet = {
      ...sharedSet,
      inquiryDate: sanitizeString(
        record.inquiryDate || record.eventDate,
        30,
        new Date().toISOString().slice(0, 10)
      ),
      destination: sanitizeString(
        record.destination || record.location,
        260,
        'Worldwide Parcel'
      ),
      itemCount: sanitizeCount(record.itemCount ?? items.length ?? record.guestCount, 1000),
      exportItems: items,
      preferredContactTime: sanitizeString(
        record.preferredContactTime || record.callbackTime,
        80,
        'Immediate / Export Desk'
      ),
    };

    const doc = await ExportEnquiry.findOneAndUpdate(
      { quoteId: safeQuoteId },
      {
        $set: exportSet,
        $addToSet: { channelsUsed: channel },
        $setOnInsert: onInsert,
      },
      { upsert: true, new: true, runValidators: true }
    ).lean();

    return { saved: true, reason: 'ok', doc, collection: 'export_enquiries' };
  }

  const cateringSet = {
    ...sharedSet,
    occasion: sanitizeString(record.occasion, 140, 'Not specified'),
    eventDate: sanitizeString(record.eventDate, 30, ''),
    cateringStyle: sanitizeString(record.cateringStyle, 80, 'Pure Vegetarian'),
    guestCount: sanitizeCount(record.guestCount, 100000),
    location: sanitizeString(record.location, 260, ''),
    callbackDate: sanitizeString(record.callbackDate, 30, ''),
    callbackTime: sanitizeString(record.callbackTime, 80, 'Immediate / Any Time'),
    selectedDishes: items,
  };

  const doc = await CateringEnquiry.findOneAndUpdate(
    { quoteId: safeQuoteId },
    {
      $set: cateringSet,
      $addToSet: { channelsUsed: channel },
      $setOnInsert: onInsert,
    },
    { upsert: true, new: true, runValidators: true }
  ).lean();

  return { saved: true, reason: 'ok', doc, collection: 'catering_enquiries' };
}
