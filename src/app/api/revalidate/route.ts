import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";

/**
 * Called by WordPress (wordpress/miras-headless theme) whenever content is
 * saved, so changes go live immediately instead of waiting for the cache TTL.
 *
 *   POST /api/revalidate   header: x-revalidate-secret: <REVALIDATE_SECRET>
 *   body (optional): { "type": "posts" | "pages" | "team" }
 */
export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  let type = "";
  try {
    type = String(((await request.json()) as { type?: string }).type ?? "");
  } catch {
    /* no body */
  }
  const tag = ["posts", "pages", "team"].includes(type) ? `wp:${type}` : "wp";
  revalidateTag(tag, { expire: 0 });
  return Response.json({ ok: true, revalidated: tag });
}
