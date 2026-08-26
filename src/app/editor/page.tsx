'use client';

import { useState } from 'react';
import ComicCanvas from '@/components/ComicCanvas';

export default function EpisodeEditor() {
  // Mock page data
  const [page] = useState({
    id: 'page_123',
    width: 1080,
    height: 1920,
    bubbles: [
      { id: 'b1', x: 200, y: 300, width: 300, height: 150, suggested_font_size: 24, text: "Wait, you can't be serious!" },
      { id: 'b2', x: 600, y: 900, width: 250, height: 120, suggested_font_size: 20, text: "I've never been more serious." }
    ]
  });

  const handleBake = async () => {
    await fetch(`/api/pages/${page.id}/bake`, { method: 'POST' });
    alert('Baking complete! Check dashboard for final export.');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-white border-r flex flex-col p-4">
        <h2 className="font-bold mb-4">Pages</h2>
        <div className="flex-1 overflow-y-auto space-y-2">
          {/* Page list thumbnails */}
          <div className="h-32 bg-gray-200 rounded border-2 border-blue-500 cursor-pointer"></div>
          <div className="h-32 bg-gray-200 rounded cursor-pointer opacity-50"></div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col p-4 overflow-y-auto items-center">
        <div className="w-full flex justify-between items-center mb-4 max-w-[1080px]">
          <h1 className="text-xl font-bold font-sans">Episode 1 Editor</h1>
          <button onClick={handleBake} className="bg-green-600 text-white px-4 py-2 rounded">
            Bake Page
          </button>
        </div>
        <ComicCanvas page={page} />
      </main>

      <aside className="w-72 bg-white border-l p-4 flex flex-col">
        <h2 className="font-bold mb-4">Inspector</h2>
        <p className="text-sm text-gray-500 mb-4">Edit bubble styles or prompt constraints here.</p>
        
        <label className="block text-sm font-medium mb-1">Rerender specific panel</label>
        <button className="w-full bg-blue-100 text-blue-700 py-2 rounded mb-4">
          Rerender (Keep Bubbles)
        </button>
      </aside>
    </div>
  );
}
