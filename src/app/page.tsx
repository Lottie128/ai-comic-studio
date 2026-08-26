import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-8">
      <main className="max-w-2xl">
        <h1 className="text-5xl font-extrabold tracking-tight mb-4 text-black">
          AI Comic Studio
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Generate episodic comics, tweak bubble placements, and bake final graphics—all powered by Cloudflare LLMs and D1 storage.
        </p>

        <div className="flex gap-4 justify-center">
          <Link
            href="/login"
            className="px-6 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            Get Started
          </Link>
          <Link
            href="/editor"
            className="px-6 py-3 bg-white text-black border border-gray-300 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Try Editor Preview
          </Link>
        </div>
      </main>

      <footer className="mt-16 text-gray-400 text-sm">
        Powered by Next.js, Vercel, and Cloudflare D1
      </footer>
    </div>
  );
}
