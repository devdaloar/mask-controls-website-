import Link from 'next/link';
import { Home, ArrowRight } from 'lucide-react';

export const metadata = {
  title: "404 - Page Not Found | MASK Control Systems",
  description: "The requested industrial automation page could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-20 bg-[#070D16]">
      <div className="max-w-lg w-full text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/30 text-[#6DA7BF] text-3xl font-extrabold font-mono">
          404
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Page Not Found
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed max-w-md mx-auto">
          The requested page could not be located. It may have been updated during our engineering platform upgrade or moved to a dedicated section.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all flex items-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
          <Link
            href="/services/"
            className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/10 transition-all flex items-center gap-2"
          >
            <span>Explore Services</span>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}
