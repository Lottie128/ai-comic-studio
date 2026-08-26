'use client';

import { useState, useRef, useEffect } from 'react';
import { autosizeFontToBox } from '@/lib/autosize';

type Bubble = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  text?: string;
  suggested_font_size?: number;
};

type PageData = {
  id: string;
  width: number;
  height: number;
  bubbles: Bubble[];
};

export default function ComicCanvas({ page }: { page: PageData }) {
  const [bubbles, setBubbles] = useState<Bubble[]>(page.bubbles);
  
  const saveBubbleText = async (bubbleId: string, text: string) => {
    try {
      await fetch(`/api/bubbles/${bubbleId}`, {
        method: 'PATCH',
        body: JSON.stringify({ text }),
      });
    } catch (e) {
      console.error('Failed to save bubble text');
    }
  };

  return (
    <div className="relative w-full max-w-[1080px] mx-auto border" style={{ aspectRatio: `${page.width}/${page.height}` }}>
      {/* Base Image */}
      <img
        src={`/api/pages/${page.id}/image`}
        alt={`Page ${page.id}`}
        className="absolute inset-0 w-full h-full object-contain"
      />
      
      {/* SVG Overlay for Bubbles */}
      <svg
        viewBox={`0 0 ${page.width} ${page.height}`}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {bubbles.map((b) => (
          <foreignObject
            key={b.id}
            x={b.x}
            y={b.y}
            width={b.width}
            height={b.height}
            className="pointer-events-auto"
          >
            <textarea
              className="w-full h-full bg-transparent outline-none resize-none overflow-hidden flex items-center justify-center text-center p-2 text-black font-semibold leading-tight focus:ring-2 focus:ring-blue-500"
              style={{
                fontSize: `${autosizeFontToBox(b.text || '', b.width, b.height, b.suggested_font_size || 16)}px`,
              }}
              defaultValue={b.text || ''}
              onBlur={(e) => saveBubbleText(b.id, e.target.value)}
              placeholder="Enter text..."
              aria-label="Comic bubble text"
              role="textbox"
            />
          </foreignObject>
        ))}
      </svg>
    </div>
  );
}
