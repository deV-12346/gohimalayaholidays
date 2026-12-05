"use client";
import Link from "next/link";

export default function HeroButtons() {
  return (
    <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
      <div className="hero-btn">
        <Link
          href="/packages"
          className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold transition-transform duration-300 hover:scale-105"
          style={{
            background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
            color: "#fff",
            boxShadow: "0 0 24px rgba(124,58,237,0.45)",
          }}
        >
          Explore Packages
        </Link>
      </div>

      <div className="hero-btn">
        <Link
          href="/enquiry"
          className="inline-flex items-center justify-center rounded-full px-8 py-2.5 text-sm font-semibold transition-colors duration-300 hover:bg-white/15"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "0.1px solid rgba(255,255,255,0.3)",
            color: "rgba(240,235,255,0.9)",
            backdropFilter: "blur(8px)",
          }}
        >
          Enquiry Now
        </Link>
      </div>
    </div>
  );
}