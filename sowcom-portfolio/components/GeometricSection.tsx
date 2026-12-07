'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GeometricSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shapeRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    shapeRefs.current.forEach((shape, idx) => {
      gsap.fromTo(
        shape,
        { opacity: 0, scale: 0, rotation: -180 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 1,
          ease: 'back.out',
          scrollTrigger: {
            trigger: shape,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 0.5,
            markers: false,
          },
          delay: idx * 0.1,
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const shapes = [
    { type: 'square', delay: 0 },
    { type: 'circle', delay: 0.2 },
    { type: 'triangle', delay: 0.4 },
    { type: 'square', delay: 0.6 },
    { type: 'circle', delay: 0.8 },
    { type: 'triangle', delay: 1 },
  ];

  return (
    <section ref={containerRef} className="py-20 bg-dark border-t border-line px-5 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-accent text-4xl font-bold mb-16 text-center">
          Créativité géométrique
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {shapes.map((shape, idx) => (
            <div
              key={idx}
              ref={(el) => {
                if (el) shapeRefs.current[idx] = el;
              }}
              className="aspect-square flex items-center justify-center group cursor-pointer"
            >
              {shape.type === 'square' && (
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent-bright rounded group-hover:rounded-none transition duration-300 transform group-hover:scale-110" />
              )}
              {shape.type === 'circle' && (
                <div className="w-16 h-16 bg-gradient-to-br from-accent-bright to-accent rounded-full group-hover:rounded-lg transition duration-300 transform group-hover:scale-110" />
              )}
              {shape.type === 'triangle' && (
                <div className="w-0 h-0 border-l-8 border-r-8 border-b-16 border-l-transparent border-r-transparent border-b-accent group-hover:border-b-accent-bright transition duration-300 transform group-hover:scale-110" />
              )}
            </div>
          ))}
        </div>

        <p className="text-muted text-center mt-16 max-w-2xl mx-auto">
          Chaque projet est une composition d'éléments créatifs, pensés pour capturer l'essence de votre marque.
        </p>
      </div>
    </section>
  );
}
