import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

// Lazy-init: only connect when env vars are present (Vercel injects them
// automatically once you add a Redis integration from the Marketplace).
function getRedis(): Redis | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

export async function POST(req: Request) {
  try {
    const { email } = (await req.json()) as { email?: string };

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const redis = getRedis();

    if (redis) {
      // Store as a sorted set: score = timestamp, member = email.
      // Duplicates are silently ignored (same email won't be added twice).
      await redis.zadd("subscribers", {
        score: Date.now(),
        member: email.toLowerCase(),
      });
    } else {
      // No Redis configured — log to server console so it's not lost
      console.log(`[subscribe] ${new Date().toISOString()} — ${email}`);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
