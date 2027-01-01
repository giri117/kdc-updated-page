import crypto from 'node:crypto';
import { AdminConfig, connectMongo, isMongoConfigured } from './mongo.mjs';

const OWNER_CONFIG_ID = 'owner_config';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

// Ephemeral in-memory fallback secret when ADMIN_SESSION_SECRET is not set in env
const runtimeSessionSecret =
  process.env.ADMIN_SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

const loginAttemptsByKey = new Map();

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function base64UrlDecode(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLen), 'base64').toString('utf8');
}

function signPayload(payloadB64) {
  return crypto
    .createHmac('sha256', runtimeSessionSecret)
    .update(payloadB64)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyHashedPassword(password, storedHash) {
  if (typeof password !== 'string' || typeof storedHash !== 'string') return false;
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const stored = Buffer.from(keyHex, 'hex');
    if (derived.length !== stored.length) return false;
    return crypto.timingSafeEqual(derived, stored);
  } catch {
    return false;
  }
}

export function verifyEnvPassword(password, envPass) {
  if (typeof password !== 'string' || typeof envPass !== 'string' || !envPass) return false;
  const a = crypto.createHash('sha256').update(password).digest();
  const b = crypto.createHash('sha256').update(envPass).digest();
  return crypto.timingSafeEqual(a, b);
}

export function createOwnerToken() {
  const payload = {
    role: 'owner',
    exp: Date.now() + SESSION_TTL_MS,
  };
  const payloadB64 = base64UrlEncode(JSON.stringify(payload));
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifyOwnerToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sig] = parts;
  const expectedSig = signPayload(payloadB64);

  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }

  try {
    const parsed = JSON.parse(base64UrlDecode(payloadB64));
    if (parsed?.role !== 'owner') return false;
    if (typeof parsed?.exp !== 'number' || parsed.exp < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}

export function extractBearerToken(authHeader) {
  if (typeof authHeader !== 'string') return null;
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  return match ? match[1].trim() : null;
}

export function isRateLimited(clientKey, maxAttempts = 8, windowMs = 60_000) {
  const now = Date.now();
  const entry = loginAttemptsByKey.get(clientKey);
  if (!entry || now > entry.resetAt) {
    loginAttemptsByKey.set(clientKey, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  loginAttemptsByKey.set(clientKey, entry);
  return entry.count > maxAttempts;
}

export async function getAdminAuthStatus(authHeader) {
  const mongoConfigured = isMongoConfigured();
  const envPasswordSet = Boolean(process.env.ADMIN_PASSWORD?.trim());
  let claimedInDb = false;

  if (mongoConfigured) {
    try {
      await connectMongo();
      const existing = await AdminConfig.findById(OWNER_CONFIG_ID).select('_id').lean();
      claimedInDb = Boolean(existing);
    } catch {
      return {
        mongoConfigured: true,
        mongoConnected: false,
        envPasswordSet,
        setupRequired: false,
        authenticated: false,
      };
    }
  }

  const token = extractBearerToken(authHeader);
  const authenticated = Boolean(token && verifyOwnerToken(token));

  return {
    mongoConfigured,
    mongoConnected: mongoConfigured,
    envPasswordSet,
    setupRequired: mongoConfigured && !envPasswordSet && !claimedInDb,
    authenticated,
  };
}

export async function claimFirstRunOwnerPassword(password) {
  const envPassword = process.env.ADMIN_PASSWORD?.trim();
  if (envPassword) {
    return { ok: false, status: 403, error: 'Owner password is already managed via server configuration.' };
  }

  if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
    return { ok: false, status: 400, error: 'Password must be between 8 and 128 characters.' };
  }

  const conn = await connectMongo();
  if (!conn) {
    return { ok: false, status: 503, error: 'MongoDB is not configured yet.' };
  }

  const passwordHash = hashPassword(password);
  try {
    // Atomic insert with fixed unique _id prevents race conditions during first-run claim
    await AdminConfig.create({
      _id: OWNER_CONFIG_ID,
      passwordHash,
      claimedAt: new Date(),
    });
  } catch (err) {
    if (err && typeof err === 'object' && 'code' in err && err.code === 11000) {
      return { ok: false, status: 409, error: 'Owner password has already been set up.' };
    }
    throw err;
  }

  return { ok: true, status: 201, token: createOwnerToken() };
}

export async function verifyOwnerLoginPassword(password) {
  if (typeof password !== 'string' || !password) {
    return { ok: false, status: 400, error: 'Password is required.' };
  }

  // Configured env password always overrides any first-run claimed fallback hash
  const envPassword = process.env.ADMIN_PASSWORD?.trim();
  if (envPassword) {
    if (verifyEnvPassword(password, envPassword)) {
      return { ok: true, status: 200, token: createOwnerToken() };
    }
    return { ok: false, status: 401, error: 'Invalid owner password.' };
  }

  const conn = await connectMongo();
  if (!conn) {
    return { ok: false, status: 503, error: 'MongoDB is not configured yet.' };
  }

  const config = await AdminConfig.findById(OWNER_CONFIG_ID).select('passwordHash').lean();
  if (!config?.passwordHash) {
    return { ok: false, status: 409, error: 'Owner setup is required before signing in.' };
  }

  if (verifyHashedPassword(password, config.passwordHash)) {
    return { ok: true, status: 200, token: createOwnerToken() };
  }

  return { ok: false, status: 401, error: 'Invalid owner password.' };
}
