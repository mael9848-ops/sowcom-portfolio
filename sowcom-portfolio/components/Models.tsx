'use client';

export default function Models() {
  return (
    <section id="models" className="py-20 bg-panel border-t border-line px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-accent text-4xl font-bold mb-8">Double expertise</h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-display text-accent-bright text-2xl font-bold mb-4">Communication</h3>
            <p className="text-muted mb-6 leading-relaxed">
              En parallèle de ma pratique en communication et production créative, j'évolue aussi dans le mannequinat photo. Cette double expertise me permet d'allier vision stratégique et sensibilité artistique, avec une compréhension concrète des enjeux de l'image, de la direction artistique et de la création de contenu.
            </p>
            <ul className="space-y-2 text-muted">
              <li>• Stratégie de communication</li>
              <li>• Direction artistique</li>
              <li>• Production digitale et événementielle</li>
              <li>• Création de contenu</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-accent-bright text-2xl font-bold mb-4">Mannequinat</h3>
            <p className="text-muted mb-6 leading-relaxed">
              En tant que modèle photo, je collabore avec des photographes et créateurs renommés. Cette expérience me donne une perspective unique sur la direction artistique, le styling et la production visuelle.
            </p>
            <div className="bg-dark rounded p-6 border border-line">
              <p className="text-muted mb-4 text-sm">Collaborations avec des photographes et créateurs :</p>
              <div className="flex flex-wrap gap-2">
                {['@art_by_naudy', '@shootby_evie', '@grindseason.world', '@inhisworld_', '@emmajc_pics', '@oyokis'].map((handle) => (
                  <span key={handle} className="bg-line px-3 py-1 rounded text-xs text-muted">
                    {handle}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
