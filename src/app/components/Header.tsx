"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full flex items-center justify-between px-6 py-4 bg-transparent absolute top-0 z-20">
      <h1 className="text-2xl font-bold text-white">StreamBox</h1>

      <nav className="flex gap-6 text-white font-medium">
        <Link href="/">Home</Link>
        <Link href="/movies">Movies</Link>
        <Link href="/series">Series</Link>
      </nav>
    </header>
  );
}
