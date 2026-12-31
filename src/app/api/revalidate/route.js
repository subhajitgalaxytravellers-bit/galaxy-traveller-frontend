import { revalidatePath } from 'next/cache';
import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';

// On-demand ISR endpoint called by the backend (utils/revalidate.js) after any
// content change: GET /api/revalidate?tag=<tours|blogs|...>&secret=<REVALIDATE_SECRET>
const KNOWN_TAGS = new Set(['tours', 'blogs', 'destinations', 'hero', 'flyers', 'policy', 'features', 'global']);

function secretMatches(given) {
  const expected = process.env.REVALIDATE_SECRET || '';
  if (!expected || !given) return false;
  const a = Buffer.from(String(given));
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  if (!secretMatches(searchParams.get('secret'))) {
    return NextResponse.json({ revalidated: false, message: 'Invalid secret' }, { status: 401 });
  }

  const tag = searchParams.get('tag') || 'global';
  if (!KNOWN_TAGS.has(tag)) {
    return NextResponse.json({ revalidated: false, message: 'Unknown tag' }, { status: 400 });
  }

  // Data fetches are not tagged individually, so refresh every page that
  // shares the root layout (nav, footer and listings all read this content).
  revalidatePath('/', 'layout');
  return NextResponse.json({ revalidated: true, tag, now: Date.now() });
}
