'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-panel border-t border-line py-16 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-display text-accent font-bold mb-4">SOWCOM</h3>
            <p className="text-muted text-sm mb-4">
              Communication créative pour les marques exigeantes.
            </p>
            <div className="flex gap-3">
              <a href="https://instagram.com/shainaleduc" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent transition">
                Instagram
              </a>
              <a href="https://instagram.com/sowcomm" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent transition">
                @sowcomm
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-accent text-sm font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-muted text-sm">
              <li><Link href="#services" className="hover:text-light transition">Contenus</Link></li>
              <li><Link href="#services" className="hover:text-light transition">Événementiel</Link></li>
              <li><Link href="#services" className="hover:text-light transition">Création graphique</Link></li>
              <li><Link href="#services" className="hover:text-light transition">Shooting & tournage</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-accent text-sm font-bold mb-4">Navigation</h4>
            <ul className="space-y-2 text-muted text-sm">
              <li><Link href="#about" className="hover:text-light transition">À propos</Link></li>
              <li><Link href="#portfolio" className="hover:text-light transition">Portfolio</Link></li>
              <li><Link href="#process" className="hover:text-light transition">Processus</Link></li>
              <li><Link href="#contact" className="hover:text-light transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-accent text-sm font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-muted text-sm">
              <li><a href="mailto:shainamodell@gmail.com" className="hover:text-light transition">shainamodell@gmail.com</a></li>
              <li><a href="mailto:ssowcomm@gmail.com" className="hover:text-light transition">ssowcomm@gmail.com</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-line pt-8">
          <p className="text-muted text-sm text-center">
            © 2026 SOWCOM – Shaïna Leduc. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
