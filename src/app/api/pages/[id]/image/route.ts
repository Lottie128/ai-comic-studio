import { NextResponse } from 'next/server';
import { getD1Client } from '@/lib/db';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = getD1Client();

  // Fetch from D1
  /*
  const row = await db.prepare('SELECT image_blob, image_mime FROM pages WHERE id = ?').bind(id).first();
  */
  
  // Mock image generation for dev
  const mockImage = Buffer.from('mock_image_bytes'); 
  const mimeType = 'image/png'; // row?.image_mime

  return new NextResponse(mockImage, {
    headers: {
      'Content-Type': mimeType,
      'Cache-Control': 'public, max-age=31536000'
    }
  });
}
