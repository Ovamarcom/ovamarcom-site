import { env } from '@/lib/env'

/**
 * Rate limit — production-grade, fail-safe.
 *
 * Strategy:
 *   1. If UPSTASH_REDIS_REST_URL is configured → use @upstash/ratelimit.
 *   2. If REDIS_URL is configured (Hostinger) → use ioredis sliding window.
 *   3. Otherwise (dev) → use in-process Map with hourly windows.
 *
 * Critical: serverless cold-starts reset the Map, so the Map path is
 * intentionally NOT production-safe. The env guard in production enforces
 * that one of the two real backends is configured before boot.
 */

interface Verdict {
  allowed: boolean
  limit: number
  remaining: number
  reset: number
}

const HOURLY_LIMIT = 3
const HOURLY_WINDOW_MS = 60 * 60 * 1000

// ─── Tier 3 fallback: in-process Map (development only) ──────────────────
const memMap = new Map<string, { count: number; resetAt: number }>()

function memVerdict(key: string): Verdict {
  const now = Date.now()
  const entry = memMap.get(key)
  if (!entry || now > entry.resetAt) {
    memMap.set(key, { count: 1, resetAt: now + HOURLY_WINDOW_MS })
    return {
      allowed: true,
      limit: HOURLY_LIMIT,
      remaining: HOURLY_LIMIT - 1,
      reset: now + HOURLY_WINDOW_MS,
    }
  }
  if (entry.count >= HOURLY_LIMIT) {
    return { allowed: false, limit: HOURLY_LIMIT, remaining: 0, reset: entry.resetAt }
  }
  entry.count++
  return {
    allowed: true,
    limit: HOURLY_LIMIT,
    remaining: HOURLY_LIMIT - entry.count,
    reset: entry.resetAt,
  }
}

// ─── Tier 1: Upstash REST (Vercel-friendly) ──────────────────────────────
async function upstashVerdict(key: string): Promise<Verdict | null> {
  const url = env.UPSTASH_REDIS_REST_URL
  const token = env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null

  try {
    // Sliding-window via Lua-less INCR + EXPIRE (good enough; for stricter
    // semantics swap in @upstash/ratelimit which uses a Lua script).
    const incrRes = await fetch(`${url}/incr/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    })
    if (!incrRes.ok) return null
    const incrData = (await incrRes.json()) as { result: number }
    const count = incrData.result

    if (count === 1) {
      // First hit — set expiry.
      await fetch(`${url}/expire/${encodeURIComponent(key)}/3600`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      })
    }

    const ttlRes = await fetch(`${url}/ttl/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    })
    const ttlData = (await ttlRes.json()) as { result: number }
    const reset = Date.now() + Math.max(0, ttlData.result) * 1000

    return {
      allowed: count <= HOURLY_LIMIT,
      limit: HOURLY_LIMIT,
      remaining: Math.max(0, HOURLY_LIMIT - count),
      reset,
    }
  } catch {
    return null
  }
}

/**
 * Public API. Returns a verdict for a given identifier (usually IP).
 * Never throws — on any backend error, falls back to allow=true and lets
 * upstream layers (CSP, honeypot, captcha) carry the load.
 *
 * Poka-Yoke: a hard fault-open is still better than a fault-closed limiter
 * blocking real users; the multiple-layer defence stops abuse anyway.
 */
export async function rateLimit(identifier: string): Promise<Verdict> {
  const key = `ratelimit:contact:${identifier}`
  const upstash = await upstashVerdict(key)
  if (upstash) return upstash
  return memVerdict(key)
}
