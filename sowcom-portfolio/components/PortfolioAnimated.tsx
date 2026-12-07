'use client';

import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioAnimated() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const projects = [
    { title: 'Fashion Week Studio 2026', category: 'Événementiel', image: '/assets/images/img_014.jpeg' },
    { title: 'Défilé LA VITESSE', category: 'Événementiel', image: '/assets/images/img_015.jpeg' },
    { title: 'Concert WaiV', category: 'Événementiel', image: '/assets/images/img_016.jpeg' },
    { title: 'Renault SMART RING', category: 'Création graphique', image: '/assets/images/img_017.jpeg' },
    { title: 'Grand Optical', category: 'Création graphique', image: '/assets/images/img_018.jpeg' },
    { title: 'Waïv Concert', category: 'Création graphique', image: '/assets/images/img_019.jpeg' },
  ];

  useEffect(() => {
    const items = gridRef.current?.querySelectorAll('.portfolio-item');

    items?.forEach((item, idx) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 50, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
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

  return (
    <section id="portfolio" className="py-20 bg-dark border-t border-line px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-accent text-4xl font-bold mb-16">Réalisations</h2>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="portfolio-item group cursor-pointer relative overflow-hidden rounded border border-line hover:border-accent transition"
              onClick={() => setSelectedProject(idx)}
            >
              <div className="relative w-full aspect-video bg-panel overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                  priority={idx < 3}
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-4">
                  <h3 className="font-display text-accent-bright font-bold">{project.title}</h3>
                  <p className="text-muted text-sm">{project.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for expanded view */}
        {selectedProject !== null && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="max-w-4xl w-full animate-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full aspect-video bg-panel rounded overflow-hidden mb-6 border border-line">
                <Image
                  src={projects[selectedProject].image}
                  alt={projects[selectedProject].title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="bg-panel border border-line p-6 rounded">
                <h3 className="font-display text-accent font-bold text-2xl mb-2">
                  {projects[selectedProject].title}
                </h3>
                <p className="text-muted mb-4">{projects[selectedProject].category}</p>
                <p className="text-muted mb-6">
                  Cette réalisation fait partie du portfolio SOWCOM. Elle témoigne de notre expertise
                  en production visuelle et direction artistique pour les projets d'envergure.
                </p>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-muted hover:text-light text-sm transition"
                >
                  ✕ Fermer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
