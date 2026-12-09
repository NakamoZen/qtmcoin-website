import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { timingSafeEqual } from "crypto";

let redis: Redis | null | undefined;

function getRedis(): Redis | null {
  if (redis !== undefined) return redis;
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    redis = null;
    return null;
  }
  redis = new Redis({ url, token });
  return redis;
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  return timingSafeEqual(Buffer.from(a), Buffer.from(b));
}

export async function GET(req: Request) {
  const adminKey = process.env.ADMIN_KEY;
  if (!adminKey) {
    return NextResponse.json({ error: "ADMIN_KEY not configured" }, { status: 503 });
  }

  const { searchParams } = new URL(req.url);
  const key = searchParams.get("key") ?? "";
  if (!safeEqual(key, adminKey)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const r = getRedis();
  if (!r) {
    return NextResponse.json({ error: "Redis not configured" }, { status: 503 });
  }

  const results = await r.zrange<string[]>("subscribers", 0, -1, { rev: true, withScores: true });

  const subscribers: { email: string; subscribed_at: string }[] = [];
  for (let i = 0; i < results.length; i += 2) {
    subscribers.push({
      email: results[i] as string,
      subscribed_at: new Date(Number(results[i + 1])).toISOString(),
    });
  }

  return NextResponse.json({
    total: subscribers.length,
    subscribers,
  });
}
