'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HeroAnimated() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bg1Ref = useRef<HTMLDivElement>(null);
  const bg2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Timeline animation
    const tl = gsap.timeline();

    // Animate background elements
    tl.fromTo(
      [bg1Ref.current, bg2Ref.current],
      { opacity: 0, scale: 0.8 },
      { opacity: 0.2, scale: 1, duration: 1.5, ease: 'power2.out' },
      0
    );

    // Animate title
    if (titleRef.current) {
      const letters = titleRef.current.querySelectorAll('span');
      tl.fromTo(
        letters,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'back.out' },
        0.2
      );
    }

    // Animate subtitle
    tl.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      0.6
    );

    // Animate CTA buttons
    if (ctaRef.current) {
      const buttons = ctaRef.current.querySelectorAll('a');
      if (buttons.length > 0) {
        tl.fromTo(
          buttons,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
          0.8
        );
      }
    }

    // Mouse follow effect for background
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;

      gsap.to(bg1Ref.current, {
        x: x * 50,
        y: y * 50,
        duration: 0.3,
        overwrite: 'auto',
      });

      gsap.to(bg2Ref.current, {
        x: -x * 30,
        y: -y * 30,
        duration: 0.3,
        overwrite: 'auto',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dark px-5 pt-20">
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <h1
          ref={titleRef}
          className="font-display text-accent font-bold text-6xl md:text-8xl leading-tight mb-6"
        >
          <span>S</span>
          <span>O</span>
          <span>W</span>
          <span>C</span>
          <span>O</span>
          <span>M</span>
          <em className="block font-display font-bold text-sm md:text-lg tracking-widest mt-4 text-light not-italic">
            COMMUNICATION CRÉATIVE
          </em>
        </h1>

        <p
          ref={subtitleRef}
          className="text-muted text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Stratégie, contenus digitaux, événements et productions visuelles pour les marques exigeantes.
        </p>

        <div ref={ctaRef} className="flex gap-4 justify-center flex-wrap">
          <Link
            href="#services"
            className="bg-accent hover:bg-accent-bright text-white font-bold py-3 px-8 transition transform hover:scale-105"
          >
            Découvrir les services
          </Link>
          <Link
            href="#contact"
            className="border-2 border-accent text-white font-bold py-3 px-8 hover:bg-accent/10 transition"
          >
            Me contacter
          </Link>
        </div>
      </div>

      {/* Animated background elements */}
      <div
        ref={bg1Ref}
        className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10 opacity-20"
      ></div>
      <div
        ref={bg2Ref}
        className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10 opacity-20"
      ></div>
    </section>
  );
}
