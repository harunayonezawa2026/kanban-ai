import { Redis } from "@upstash/redis";

const COUNT_KEY = "kanban-ai:lp-generated";
export const LIMIT = 50;

let _redis: Redis | null = null;
function redis(): Redis {
  if (_redis) return _redis;
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) {
    throw new Error("Upstash credentials missing (KV_REST_API_URL / KV_REST_API_TOKEN)");
  }
  _redis = new Redis({ url, token });
  return _redis;
}

export async function getCount(): Promise<number> {
  try {
    const v = await redis().get<number | string>(COUNT_KEY);
    if (v === null || v === undefined) return 0;
    const n = typeof v === "number" ? v : parseInt(String(v), 10);
    return Number.isFinite(n) ? n : 0;
  } catch (e) {
    console.error("[counter] getCount failed:", e);
    return 0;
  }
}

export async function increment(): Promise<number> {
  return await redis().incr(COUNT_KEY);
}

export async function isLimitReached(): Promise<boolean> {
  const count = await getCount();
  return count >= LIMIT;
}

export type CounterStatus = {
  count: number;
  limit: number;
  remaining: number;
  closed: boolean;
};

export async function getStatus(): Promise<CounterStatus> {
  const count = await getCount();
  const remaining = Math.max(0, LIMIT - count);
  return {
    count,
    limit: LIMIT,
    remaining,
    closed: count >= LIMIT,
  };
}
