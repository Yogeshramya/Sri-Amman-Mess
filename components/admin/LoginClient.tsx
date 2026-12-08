'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { AlertTriangle, Lock, ShieldCheck } from 'lucide-react';

interface LoginClientProps {
  mongoConfigured: boolean;
  dbConnected: boolean;
  authSecretConfigured: boolean;
  hasAdminUser: boolean;
  defaultEmailHint: string;
}

export function LoginClient({
  mongoConfigured,
  dbConnected,
  authSecretConfigured,
  hasAdminUser,
  defaultEmailHint,
}: LoginClientProps) {
  const [name, setName] = useState('Sri Amman Mess Admin');
  const [email, setEmail] = useState(defaultEmailHint);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isSetupMode = mongoConfigured && dbConnected && !hasAdminUser;
  const envReady = mongoConfigured && dbConnected && authSecretConfigured;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!envReady) return;

    setSubmitting(true);
    setError(null);

    try {
      const endpoint = isSetupMode ? '/api/admin/setup' : '/api/admin/login';
      const body = isSetupMode
        ? { name, email, password }
        : { email, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed.');
      }

      window.location.assign('/admin/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-maroon-dark via-maroon to-maroon-dark px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-gold/40 bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-gold bg-cream shadow-sm">
            <Image
              src="/logo.png"
              alt="Sri Amman Mess logo"
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
          <h1 className="mt-4 font-heading text-2xl font-bold text-ink">
            {isSetupMode ? 'Initial Admin Setup' : 'Admin Sign In'}
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Sri Amman Mess (ஸ்ரீ அம்மன் மெஸ்)
          </p>
        </div>

        {!envReady && (
          <div className="mt-6 space-y-2 rounded-2xl border border-gold/60 bg-cream p-4 text-xs text-ink">
            <div className="flex items-center gap-2 font-semibold text-maroon">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>Environment Configuration Required</span>
            </div>
            <p className="leading-relaxed text-ink-muted">
              Update <code className="font-mono font-semibold">.env.local</code> and restart the server:
            </p>
            <ul className="list-disc space-y-1 pl-5 text-ink-muted">
              {!mongoConfigured && (
                <li>
                  Set <code>MONGODB_URI</code>
                </li>
              )}
              {mongoConfigured && !dbConnected && (
                <li>
                  Could not connect to MongoDB — verify <code>MONGODB_URI</code> and Atlas IP access.
                </li>
              )}
              {!authSecretConfigured && (
                <li>
                  Set <code>AUTH_SECRET</code> (at least 16 random characters)
                </li>
              )}
            </ul>
          </div>
        )}

        {isSetupMode && envReady && (
          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-leaf/30 bg-leaf/10 p-3.5 text-xs text-leaf-dark">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              No administrator account exists in MongoDB yet. Create your first
              administrator login below to initialize the menu, categories, and
              gallery collections.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {isSetupMode && (
            <div>
              <label
                htmlFor="admin-name"
                className="block text-sm font-medium text-ink"
              >
                Administrator Name
              </label>
              <input
                id="admin-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-maroon/20 bg-cream/30 px-4 py-2.5 text-sm text-ink focus:border-maroon focus:bg-white focus:outline-none focus:ring-2 focus:ring-maroon/20"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-medium text-ink"
            >
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@sriammanmess.in"
              className="mt-1 w-full rounded-xl border border-maroon/20 bg-cream/30 px-4 py-2.5 text-sm text-ink focus:border-maroon focus:bg-white focus:outline-none focus:ring-2 focus:ring-maroon/20"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-medium text-ink"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              minLength={isSetupMode ? 8 : 1}
              autoComplete={isSetupMode ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={
                isSetupMode ? 'Minimum 8 characters' : 'Enter your password'
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 bg-cream/30 px-4 py-2.5 text-sm text-ink focus:border-maroon focus:bg-white focus:outline-none focus:ring-2 focus:ring-maroon/20"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-maroon/25 bg-maroon/10 px-3.5 py-2.5 text-xs font-medium text-maroon-dark">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!envReady || submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-maroon-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>
              {submitting
                ? 'Please wait...'
                : isSetupMode
                  ? 'Create Admin Account & Enter'
                  : 'Sign In to Dashboard'}
            </span>
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/en"
            className="text-xs font-medium text-maroon hover:underline"
          >
            ← Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
