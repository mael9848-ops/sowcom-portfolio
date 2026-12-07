'use client';

import Link from 'next/link';
import { useEffect, useRef, Suspense, lazy } from 'react';
import gsap from 'gsap';

const Canvas3D = lazy(() => import('./Canvas3D'));

export default function Hero3D() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Timeline animation
    const tl = gsap.timeline();

    // Animate title letters
    if (titleRef.current) {
      const letters = titleRef.current.querySelectorAll('span');
      tl.fromTo(
        letters,
        { opacity: 0, y: 30, rotationZ: -10 },
        { opacity: 1, y: 0, rotationZ: 0, duration: 0.6, stagger: 0.08, ease: 'back.out' },
        0
      );
    }

    // Animate subtitle
    tl.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      0.4
    );

    // Animate CTA buttons
    if (ctaRef.current) {
      const buttons = ctaRef.current.querySelectorAll('a');
      if (buttons.length > 0) {
        tl.fromTo(
          buttons,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
          0.6
        );
      }
    }

    // Animate canvas
    tl.fromTo(
      canvasRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' },
      0.4
    );

    // Mouse follow effect for canvas
    const handleMouseMove = (e: MouseEvent) => {
      if (canvasRef.current) {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;

        gsap.to(canvasRef.current, {
          x: x * 20,
          y: y * 20,
          duration: 0.3,
          overwrite: 'auto',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dark px-5 pt-20">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="relative z-10">
          <h1
            ref={titleRef}
            className="font-display text-accent font-bold text-6xl md:text-7xl leading-tight mb-6"
          >
            <span>S</span>
            <span>O</span>
            <span>W</span>
            <span>C</span>
            <span>O</span>
            <span>M</span>
            <em className="block font-display font-bold text-sm md:text-base tracking-widest mt-4 text-light not-italic">
              COMMUNICATION CRÉATIVE
            </em>
          </h1>

          <p
            ref={subtitleRef}
            className="text-muted text-lg md:text-xl max-w-2xl mb-8 leading-relaxed"
          >
            Stratégie, contenus digitaux, événements et productions visuelles pour les marques exigeantes.
          </p>

          <div ref={ctaRef} className="flex gap-4 flex-wrap">
            <Link
              href="#services"
              className="bg-accent hover:bg-accent-bright text-white font-bold py-3 px-8 transition transform hover:scale-105"
            >
              Découvrir
            </Link>
            <Link
              href="#contact"
              className="border-2 border-accent text-white font-bold py-3 px-8 hover:bg-accent/10 transition"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Right 3D Canvas */}
        <div ref={canvasRef} className="relative h-96 md:h-full min-h-96">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-lg border border-accent/10" />
          <Suspense fallback={<div className="w-full h-full bg-panel" />}>
            <Canvas3D />
          </Suspense>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 opacity-30"></div>
    </section>
  );
}
