'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const router = useRouter();

  const handleSendMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/auth/send-magic-link', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
    if (res.ok) setSent(true);
  };

  const handleSimulateVerify = async () => {
    const res = await fetch('/api/auth/verify', {
      method: 'POST',
      body: JSON.stringify({ email, token: 'dummy_token' }),
    });
    if (res.ok) router.push('/dashboard');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="p-8 bg-white shadow rounded-lg max-w-sm w-full">
        <h1 className="text-2xl font-bold mb-4">Login</h1>
        {!sent ? (
          <form onSubmit={handleSendMagicLink} className="flex flex-col gap-4">
            <input 
              type="email" 
              placeholder="Email address" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="border p-2 rounded"
              required 
            />
            <button type="submit" className="bg-black text-white p-2 rounded">
              Send Magic Link
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-4">
            <p className="text-green-600">Magic link sent! Check your email.</p>
            {/* For demo purposes, we add a button to simulate clicking the magic link */}
            <button onClick={handleSimulateVerify} className="bg-blue-600 text-white p-2 rounded">
              Simulate Email Click
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
