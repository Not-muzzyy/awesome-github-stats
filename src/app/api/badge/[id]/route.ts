import { NextRequest, NextResponse } from 'next/server';
import { renderBadgeSvg } from '@/lib/badge-renderer';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const themeName = searchParams.get('theme') || 'default';
  const customColor = searchParams.get('color') || undefined;

  const svg = renderBadgeSvg(id, themeName, customColor);

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
