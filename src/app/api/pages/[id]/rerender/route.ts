import { NextResponse } from 'next/server';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const { keep_bubbles, bubbles } = body;
  
  if (keep_bubbles) {
    // Send prompt with `respect_bubble_boxes: true` and absolute pixel coords to Image Model
    console.log(`Rerendering page ${id} keeping bubbles at exact positions`, bubbles);
  }

  // Update DB...
  
  return NextResponse.json({
    success: true,
    message: "Page rerendered with new image"
  });
}
