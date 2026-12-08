import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

function getRedis(): Redis | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

export async function GET(req: Request) {
  // ---- Auth: require ADMIN_KEY env var ----
  const adminKey = process.env.ADMIN_KEY;
  if (!adminKey) {
    return NextResponse.json({ error: "ADMIN_KEY not configured" }, { status: 503 });
  }

  const { searchParams } = new URL(req.url);
  if (searchParams.get("key") !== adminKey) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const redis = getRedis();
  if (!redis) {
    return NextResponse.json({ error: "Redis not configured" }, { status: 503 });
  }

  // Fetch all subscribers (sorted by subscribe time, newest first)
  const results = await redis.zrange<string[]>("subscribers", 0, -1, { rev: true, withScores: true });

  // zrange with withScores returns [member, score, member, score, ...]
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
