// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest'

import { createRateLimiter, getClientIp } from '@/services/rateLimit'

describe('createRateLimiter', () => {
  it('allows up to the limit, then blocks with the wait time', () => {
    const check = createRateLimiter({ limit: 3, windowMs: 60_000 })

    expect(check('a', 0).allowed).toBe(true)
    expect(check('a', 10_000).allowed).toBe(true)
    expect(check('a', 20_000).allowed).toBe(true)
    expect(check('a', 30_000)).toEqual({ allowed: false, retryAfterSeconds: 30 })
  })

  it('allows again once the oldest attempt leaves the window', () => {
    const check = createRateLimiter({ limit: 2, windowMs: 60_000 })

    check('a', 0)
    check('a', 30_000)
    expect(check('a', 59_000).allowed).toBe(false)
    expect(check('a', 60_000).allowed).toBe(true)
    expect(check('a', 61_000).allowed).toBe(false)
  })

  it('does not count blocked attempts against the caller', () => {
    const check = createRateLimiter({ limit: 1, windowMs: 60_000 })

    check('a', 0)
    for (let time = 1_000; time < 60_000; time += 1_000) check('a', time)
    expect(check('a', 60_000).allowed).toBe(true)
  })

  it('tracks each key separately', () => {
    const check = createRateLimiter({ limit: 1, windowMs: 60_000 })

    expect(check('a', 0).allowed).toBe(true)
    expect(check('b', 0).allowed).toBe(true)
    expect(check('a', 1).allowed).toBe(false)
  })
})

describe('getClientIp', () => {
  afterEach(() => vi.unstubAllEnvs())

  it('uses the last X-Forwarded-For entry, which the caller cannot fake', () => {
    vi.stubEnv('RATE_LIMIT_IP_HEADER', '')
    const headers = new Headers({ 'x-forwarded-for': '1.1.1.1, 203.0.113.7' })
    expect(getClientIp(headers)).toBe('203.0.113.7')
  })

  it('falls back to X-Real-IP, then to "unknown"', () => {
    vi.stubEnv('RATE_LIMIT_IP_HEADER', '')
    expect(getClientIp(new Headers({ 'x-real-ip': '203.0.113.9' }))).toBe('203.0.113.9')
    expect(getClientIp(new Headers())).toBe('unknown')
  })

  it('prefers the configured header when set', () => {
    vi.stubEnv('RATE_LIMIT_IP_HEADER', 'cf-connecting-ip')
    const headers = new Headers({
      'cf-connecting-ip': '198.51.100.4',
      'x-forwarded-for': '203.0.113.7',
    })
    expect(getClientIp(headers)).toBe('198.51.100.4')
  })
})
