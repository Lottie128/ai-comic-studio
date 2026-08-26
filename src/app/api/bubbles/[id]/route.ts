import { NextResponse } from 'next/server';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { text } = await request.json();
  
  // Update D1 database
  /*
  const db = getD1Client();
  await db.prepare('UPDATE bubbles SET text = ? WHERE id = ?').bind(text, id).run();
  */
  
  return NextResponse.json({ success: true, id, text });
}
