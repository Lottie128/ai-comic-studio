import { NextResponse } from 'next/server';
import { getD1Client } from '@/lib/db';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = getD1Client();

  // Fetch from D1
  /*
  const row = await db.prepare('SELECT image_blob, image_mime FROM pages WHERE id = ?').bind(id).first();
  */
  
  // Return a valid dummy SVG image so the UI doesn't show a broken image icon
  const svg = `
    <svg width="1080" height="1920" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#e5e7eb" />
      <text x="50%" y="50%" font-family="sans-serif" font-size="40" font-weight="bold" fill="#9ca3af" text-anchor="middle" dominant-baseline="middle">
        Comic Page (1080x1920)
      </text>
    </svg>
  `;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000'
    }
  });
}
