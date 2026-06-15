"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-orange-600">
             TPT Drone Workshop 2026
             </h1>
          <p className="text-xs text-gray-500">
            Department of ECE
          </p>
        </div>

        <Link
          href="/register"
          className="bg-orange-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-orange-600"
        >
          Register Now
        </Link>
      </div>
    </nav>
  );
}