'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projects = [
    { title: 'Fashion Week Studio 2026', category: 'Événementiel', image: '/assets/images/img_014.jpeg' },
    { title: 'Défilé LA VITESSE', category: 'Événementiel', image: '/assets/images/img_015.jpeg' },
    { title: 'Concert WaiV', category: 'Événementiel', image: '/assets/images/img_016.jpeg' },
    { title: 'Renault SMART RING', category: 'Création graphique', image: '/assets/images/img_017.jpeg' },
    { title: 'Grand Optical', category: 'Création graphique', image: '/assets/images/img_018.jpeg' },
    { title: 'Waïv Concert', category: 'Création graphique', image: '/assets/images/img_019.jpeg' },
  ];

  return (
    <section id="portfolio" className="py-20 bg-dark border-t border-line px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-accent text-4xl font-bold mb-16">Réalisations</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group cursor-pointer relative overflow-hidden rounded border border-line hover:border-accent transition"
              onClick={() => setSelectedProject(idx)}
            >
              <div className="relative w-full aspect-video bg-panel overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-4">
                <h3 className="font-display text-accent-bright font-bold">{project.title}</h3>
                <p className="text-muted text-sm">{project.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for expanded view */}
        {selectedProject !== null && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <div className="max-w-4xl w-full" onClick={e => e.stopPropagation()}>
              <div className="relative w-full aspect-video bg-panel rounded overflow-hidden mb-6">
                <Image
                  src={projects[selectedProject].image}
                  alt={projects[selectedProject].title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="bg-panel border border-line p-6 rounded">
                <h3 className="font-display text-accent font-bold text-2xl mb-2">
                  {projects[selectedProject].title}
                </h3>
                <p className="text-muted mb-4">{projects[selectedProject].category}</p>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-muted hover:text-light text-sm"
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
