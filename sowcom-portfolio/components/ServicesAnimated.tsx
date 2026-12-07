'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VideoPlaceholder from './VideoPlaceholder';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesAnimated() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: 'Contenus',
      description: 'Réels, TikTok, Stories, Carrousels - contenus photo et vidéo adaptés aux plateformes digitales.',
      items: ['Reels', 'TikTok', 'Stories', 'Carrousels', 'Montage vidéo'],
      videoTitle: 'Contenus Digitaux',
      videoDesc: 'Production de contenus photo et vidéo optimisés pour les réseaux sociaux',
    },
    {
      title: 'Événementiel',
      description: 'Conception et mise en œuvre d\'événements sur-mesure, pensés pour refléter l\'identité de chaque marque.',
      items: ['Fashion Week', 'Concerts', 'Scénographie', 'Coordination', 'Animations'],
      videoTitle: 'Fashion Week Studio 2026',
      videoDesc: 'Défilé et événement de prestige capturé en exclusivité',
    },
    {
      title: 'Création graphique',
      description: 'Supports visuels sur-mesure : affiches, flyers, cartes, brochures et supports print.',
      items: ['Affiches', 'Flyers', 'Brochures', 'Cartes de visite', 'Supports print'],
      videoTitle: 'Créations Print',
      videoDesc: 'Galerie de projets graphiques et supports print personnalisés',
    },
    {
      title: 'Shooting & tournage',
      description: 'Productions photo et vidéo de la conception à la réalisation, avec direction artistique complète.',
      items: ['Direction artistique', 'Casting', 'Stylisme', 'Moodboards', 'Production vidéo'],
      videoTitle: 'Shooting No Suka Bols',
      videoDesc: 'Production vidéo et photo d\'un court métrage professionnel',
    },
  ];

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('.service-card');

    elements?.forEach((el, idx) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 0.5,
            markers: false,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-20 bg-dark border-t border-line px-5"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-accent text-4xl font-bold mb-16">Services</h2>

        <div className="space-y-20">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="service-card grid md:grid-cols-2 gap-8 pb-16 border-b border-line last:border-b-0"
            >
              <div>
                <h3 className="font-display text-accent font-bold text-2xl mb-4">
                  {service.title}
                </h3>
                <p className="text-muted mb-6">{service.description}</p>
                <div className="space-y-2">
                  {service.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="inline-block w-2 h-2 bg-accent rounded-full"></span>
                      <span className="text-light">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <VideoPlaceholder
                  title={service.videoTitle}
                  description={service.videoDesc}
                  index={idx}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
