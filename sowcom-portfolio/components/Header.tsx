'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-dark border-b border-line">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
        <Link href="/" className="font-display text-accent-bright text-xl font-bold">
          SOWCOM
        </Link>
        <nav className="flex gap-6 flex-wrap">
          <Link href="#about" className="text-muted hover:text-light transition">À propos</Link>
          <Link href="#services" className="text-muted hover:text-light transition">Services</Link>
          <Link href="#portfolio" className="text-muted hover:text-light transition">Portfolio</Link>
          <Link href="#process" className="text-muted hover:text-light transition">Processus</Link>
          <Link href="#contact" className="text-muted hover:text-light transition">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
