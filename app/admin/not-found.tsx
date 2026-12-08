import Link from 'next/link';

export default function AdminNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 text-center">
      <p className="font-heading text-5xl font-bold text-maroon">404</p>
      <h1 className="mt-3 font-heading text-2xl font-bold text-ink">
        Admin Page Not Found
      </h1>
      <Link
        href="/admin/dashboard"
        className="mt-6 rounded-full bg-maroon px-6 py-2.5 text-sm font-semibold text-white hover:bg-maroon-dark"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}
