const API_BASE = 'https://my-portfolio-oscd.onrender.com';
const CONTACT_URL = `${API_BASE}/contact`;
const HEALTH_URL = `${API_BASE}/health`;

const OUTBOX_KEY = 'portfolio.contact.outbox.v1';
const REQUEST_TIMEOUT_MS = 90000;
const RETRY_DELAYS_MS = [0, 4000, 12000, 40000];
const MAX_AGE_MS = 3 * 24 * 60 * 60 * 1000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Wakes the API (a free instance that sleeps when idle). Any request does it,
 * so this is deliberately fire-and-forget and never surfaces to the UI.
 */
export const warmUpApi = () => {
  fetch(HEALTH_URL, { method: 'GET', cache: 'no-store' }).catch(() => {});
};

const readOutbox = () => {
  try {
    const raw = window.localStorage.getItem(OUTBOX_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeOutbox = (entries) => {
  try {
    window.localStorage.setItem(OUTBOX_KEY, JSON.stringify(entries));
  } catch {
    /* storage unavailable — the in-flight attempt still runs */
  }
};

const postOnce = async (payload) => {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(CONTACT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    // A 4xx means the payload itself is wrong — retrying cannot help.
    if (response.status >= 400 && response.status < 500) return 'rejected';
    return response.ok ? 'sent' : 'retry';
  } catch {
    return 'retry';
  } finally {
    window.clearTimeout(timer);
  }
};

const deliver = async (payload) => {
  for (let attempt = 0; attempt < RETRY_DELAYS_MS.length; attempt += 1) {
    if (attempt > 0) await sleep(RETRY_DELAYS_MS[attempt]);

    const result = await postOnce(payload);
    if (result === 'sent') return true;
    if (result === 'rejected') return false;
  }

  return false;
};

/** Retries anything still sitting in the outbox. Safe to call on every load. */
export const flushOutbox = async () => {
  const outbox = readOutbox();
  if (!outbox.length) return;

  const remaining = [];

  for (const entry of outbox) {
    const sent = await deliver(entry.payload);
    const expired = Date.now() - entry.queuedAt > MAX_AGE_MS;

    if (!sent && !expired) remaining.push(entry);
  }

  writeOutbox(remaining);
};

/**
 * Hands the submission to the background and returns immediately, so the
 * visitor never waits on our infrastructure. Delivery is retried, and
 * survives a page close via localStorage.
 */
export const queueSubmission = (payload) => {
  const outbox = readOutbox();
  outbox.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    payload,
    queuedAt: Date.now(),
  });
  writeOutbox(outbox);

  void flushOutbox();
};
