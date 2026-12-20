import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#05070A] px-6 text-center text-[#F2F5F7]">
      <p className="font-mono-tech text-xs tracking-[0.2em] text-[#2EE6FF]">404</p>
      <h1 className="font-display mt-3 text-4xl font-bold tracking-tight">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#A3AEB8]">
        This route does not exist in the Position Xero experience recreation.
      </p>
      <Link
        href="/"
        className="mt-8 border border-[rgba(242,245,247,0.28)] px-6 py-3 text-sm font-medium text-[#F2F5F7] transition-colors hover:border-[#2EE6FF] hover:text-[#2EE6FF]"
      >
        Return to experience
      </Link>
    </div>
  );
}
