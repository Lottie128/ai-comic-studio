import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyToken } from '@/lib/auth';
import Link from 'next/link';

export default async function Dashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  const payload = await verifyToken(token);
  if (!payload) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">My Comics</h1>
          <Link href="/editor" className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition">
            + New Project
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Example Project Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold mb-2">Sci-Fi Adventure</h2>
            <p className="text-gray-500 text-sm mb-4">3 Episodes</p>
            <Link href="/editor" className="text-blue-600 hover:underline">View Episodes →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
