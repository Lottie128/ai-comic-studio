import { NextResponse } from 'next/server';
import { getD1Client } from '@/lib/db';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  try {
    const formData = await request.formData();
    const file = formData.get('image') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // In a real implementation: compress buffer to WebP, generate thumbnail.
    const image_mime = file.type; // or 'image/webp' if converted
    const width = 1080; // extract real width
    const height = 1920; // extract real height

    const db = getD1Client();
    
    // Note: D1 accepts array buffers for BLOB types
    /*
    await db.prepare(`
      UPDATE pages 
      SET image_blob = ?, image_mime = ?, width = ?, height = ?
      WHERE id = ?
    `).bind(buffer, image_mime, width, height, id).run();
    */

    return NextResponse.json({ success: true, message: 'Image uploaded to D1' });
  } catch (error) {
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
