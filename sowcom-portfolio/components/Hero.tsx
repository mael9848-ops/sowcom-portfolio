'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dark px-5">
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <h1 className="font-display text-accent font-bold text-6xl md:text-8xl leading-tight mb-6">
          SOWCOM
          <em className="block font-display font-bold text-sm md:text-lg tracking-widest mt-4 text-light not-italic">
            COMMUNICATION CRÉATIVE
          </em>
        </h1>
        <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Stratégie, contenus digitaux, événements et productions visuelles pour les marques exigeantes.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="#services" className="bg-accent hover:bg-accent-bright text-white font-bold py-3 px-8 transition">
            Découvrir les services
          </Link>
          <Link href="#contact" className="border-2 border-accent text-white font-bold py-3 px-8 hover:bg-accent/10 transition">
            Me contacter
          </Link>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10 opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10 opacity-20"></div>
    </section>
  );
}
