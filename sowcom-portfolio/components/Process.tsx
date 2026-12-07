'use client';

export default function Process() {
  const steps = [
    {
      title: 'Objectifs',
      description: 'Définition des objectifs précis : notoriété, engagement, conversion, fidélisation.',
    },
    {
      title: 'Cibles',
      description: 'Analyse des audiences, comportements et attentes pour identifier les publics prioritaires.',
    },
    {
      title: 'Production',
      description: 'Conception de contenus et dispositifs en cohérence avec l\'identité de marque.',
    },
    {
      title: 'Diffusion',
      description: 'Sélection des canaux pertinents et définition des modalités de diffusion optimales.',
    },
    {
      title: 'Évaluation',
      description: 'Contrôle et mesure des résultats pour optimiser les actions futures.',
    },
  ];

  return (
    <section id="process" className="py-20 bg-dark border-t border-line px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-accent text-4xl font-bold mb-4">Processus</h2>
        <p className="text-muted mb-16 max-w-2xl">
          La communication repose sur un équilibre entre réflexion stratégique, créativité et maîtrise opérationnelle. Mon approche transversale me permet d'imaginer et de piloter des projets cohérents, de la réflexion initiale à leur mise en œuvre.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="bg-panel border border-line p-6 rounded h-full flex flex-col">
                <div className="font-display text-accent text-3xl font-bold mb-4">{idx + 1}</div>
                <h3 className="font-display text-accent font-bold text-lg mb-3">{step.title}</h3>
                <p className="text-muted text-sm flex-grow">{step.description}</p>
              </div>
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-2 top-1/2 transform -translate-y-1/2 text-accent">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
