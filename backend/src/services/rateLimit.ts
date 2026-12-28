// Simple in-memory rate limiter (sliding window, per key).
// Counts live in this process only: they reset on restart and are not shared between instances.

const MAX_TRACKED_KEYS = 10_000

export type RateLimitResult = {
  allowed: boolean
  /** seconds until the next request would be allowed; 0 when allowed */
  retryAfterSeconds: number
}

export function createRateLimiter(options: { limit: number; windowMs: number }) {
  const { limit, windowMs } = options
  const hits = new Map<string, number[]>()

  function prune(now: number) {
    for (const [key, times] of hits) {
      if (times[times.length - 1] <= now - windowMs) hits.delete(key)
    }
  }

  return function check(key: string, now: number = Date.now()): RateLimitResult {
    const recent = (hits.get(key) ?? []).filter((time) => time > now - windowMs)

    if (recent.length >= limit) {
      hits.set(key, recent)
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((recent[0] + windowMs - now) / 1000)),
      }
    }

    recent.push(now)
    hits.set(key, recent)

    // keep memory bounded if many different keys show up
    if (hits.size > MAX_TRACKED_KEYS) prune(now)
    if (hits.size > MAX_TRACKED_KEYS) hits.delete(hits.keys().next().value as string)

    return { allowed: true, retryAfterSeconds: 0 }
  }
}

/**
 * Best guess at the caller's IP address.
 * Set RATE_LIMIT_IP_HEADER (e.g. "cf-connecting-ip") when a CDN or more than one proxy
 * sits in front of the server. Otherwise the last X-Forwarded-For entry is used:
 * that is the one added by the nearest proxy, so the caller cannot fake it.
 */
export function getClientIp(headers: Headers): string {
  const configuredHeader = process.env.RATE_LIMIT_IP_HEADER
  if (configuredHeader) {
    const value = headers.get(configuredHeader)?.trim()
    if (value) return value
  }

  const forwarded = headers.get('x-forwarded-for')?.split(',').pop()?.trim()
  return forwarded || headers.get('x-real-ip')?.trim() || 'unknown'
}
