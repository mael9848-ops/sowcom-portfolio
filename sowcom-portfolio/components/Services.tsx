'use client';

export default function Services() {
  const services = [
    {
      title: 'Contenus',
      description: 'Réels, TikTok, Stories, Carrousels - contenus photo et vidéo adaptés aux plateformes digitales.',
      items: ['Reels', 'TikTok', 'Stories', 'Carrousels', 'Montage vidéo'],
    },
    {
      title: 'Événementiel',
      description: 'Conception et mise en œuvre d\'événements sur-mesure, pensés pour refléter l\'identité de chaque marque.',
      items: ['Fashion Week', 'Concerts', 'Scénographie', 'Coordination', 'Animations'],
    },
    {
      title: 'Création graphique',
      description: 'Supports visuels sur-mesure : affiches, flyers, cartes, brochures et supports print.',
      items: ['Affiches', 'Flyers', 'Brochures', 'Cartes de visite', 'Supports print'],
    },
    {
      title: 'Shooting & tournage',
      description: 'Productions photo et vidéo de la conception à la réalisation, avec direction artistique complète.',
      items: ['Direction artistique', 'Casting', 'Stylisme', 'Moodboards', 'Production vidéo'],
    },
  ];

  return (
    <section id="services" className="py-20 bg-dark border-t border-line px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-accent text-4xl font-bold mb-16">Services</h2>

        <div className="space-y-16">
          {services.map((service, idx) => (
            <div key={idx} className="grid md:grid-cols-2 gap-8 pb-12 border-b border-line last:border-b-0">
              <div>
                <h3 className="font-display text-accent font-bold text-2xl mb-4">{service.title}</h3>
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
              <div className="bg-panel border border-line rounded aspect-video flex items-center justify-center">
                <span className="text-muted">Visuel en attente</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
