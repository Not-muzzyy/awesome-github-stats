/**
 * SVG Card API Route
 *
 * GET /api/card/[type]
 *
 * Query params:
 *   - username: string (required)
 *   - theme: 'default' | 'dark' | 'cobalt' | 'terminal' | 'warm'
 *   - data: base64-encoded JSON matching the card type schema
 *
 * Returns: image/svg+xml with cache headers
 */

import { NextRequest, NextResponse } from 'next/server';
import { getTheme } from '@/lib/svg/themes';
import { GymDataSchema, GamingDataSchema, ReadingDataSchema, LearningDataSchema } from '@/lib/schema';
import { renderGymCard } from '@/lib/svg/card-types/gym';
import { renderGamingCard } from '@/lib/svg/card-types/gaming';
import { renderReadingCard } from '@/lib/svg/card-types/reading';
import { renderLearningCard } from '@/lib/svg/card-types/learning';

const CARD_RENDERERS: Record<string, {
  schema: typeof GymDataSchema | typeof GamingDataSchema | typeof ReadingDataSchema | typeof LearningDataSchema;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: (data: any, theme: any) => string;
}> = {
  gym: { schema: GymDataSchema, render: renderGymCard },
  gaming: { schema: GamingDataSchema, render: renderGamingCard },
  reading: { schema: ReadingDataSchema, render: renderReadingCard },
  learning: { schema: LearningDataSchema, render: renderLearningCard },
};

/** Demo data for preview when no data param is provided */
const DEMO_DATA: Record<string, Record<string, unknown>> = {
  gym: {
    type: 'gym',
    title: 'Gym Streak',
    currentStreak: 14,
    longestStreak: 45,
    totalWorkouts: 312,
    lastWorkout: '2 hours ago',
    weeklyGoal: 5,
    weeklyProgress: [true, true, false, true, true, false, false],
  },
  gaming: {
    type: 'gaming',
    title: 'Gaming Stats',
    totalHours: 2847,
    currentGame: 'Elden Ring',
    currentGameHours: 3.5,
    topGames: [
      { name: 'Elden Ring', hours: 342 },
      { name: 'Baldur\'s Gate 3', hours: 280 },
      { name: 'Hollow Knight', hours: 156 },
      { name: 'Hades II', hours: 89 },
    ],
  },
  reading: {
    type: 'reading',
    title: 'Reading Progress',
    booksRead: 8,
    booksGoal: 24,
    currentBook: 'Designing Data-Intensive Applications',
    currentProgress: 67,
    pagesRead: 2340,
    animeWatched: 42,
    animeGoal: 50,
  },
  learning: {
    type: 'learning',
    title: 'Currently Learning',
    streakDays: 23,
    topics: [
      { name: 'Rust', progress: 45, icon: '🦀' },
      { name: 'System Design', progress: 72, icon: '🏗️' },
      { name: 'Machine Learning', progress: 28, icon: '🤖' },
    ],
  },
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ type: string }> }
) {
  const { type } = await params;

  // Validate card type
  const renderer = CARD_RENDERERS[type];
  if (!renderer) {
    return NextResponse.json(
      { error: `Invalid card type: ${type}. Valid types: ${Object.keys(CARD_RENDERERS).join(', ')}` },
      { status: 400 }
    );
  }

  // Parse query params
  const searchParams = request.nextUrl.searchParams;
  const themeName = searchParams.get('theme') || 'default';
  const dataParam = searchParams.get('data');

  // Get theme
  const theme = getTheme(themeName);

  // Parse data
  let rawData: Record<string, unknown>;
  if (dataParam) {
    try {
      const decoded = Buffer.from(dataParam, 'base64').toString('utf-8');
      rawData = JSON.parse(decoded);
    } catch {
      return NextResponse.json(
        { error: 'Invalid data parameter. Must be base64-encoded JSON.' },
        { status: 400 }
      );
    }
  } else {
    // Use demo data
    rawData = DEMO_DATA[type];
  }

  // Validate data
  const result = renderer.schema.safeParse(rawData);
  if (!result.success) {
    return NextResponse.json(
      { error: 'Invalid data format', details: result.error.issues },
      { status: 400 }
    );
  }

  // Render SVG
  const svg = renderer.render(result.data, theme);

  // Return SVG with cache headers
  return new NextResponse(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'Access-Control-Allow-Origin': '*',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
