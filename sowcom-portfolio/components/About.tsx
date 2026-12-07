'use client';

export default function About() {
  return (
    <section id="about" className="py-20 bg-dark border-t border-line px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-accent text-4xl font-bold mb-12">À propos</h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-light font-medium mb-6 leading-relaxed">
              Je m'appelle Shaïna, et j'accompagne les marques dans la conception et le déploiement de leurs stratégies de communication.
            </p>
            <p className="text-muted mb-6 leading-relaxed">
              Depuis 3 ans, j'apporte une approche à la fois stratégique et créative, avec un objectif clair : valoriser l'image, renforcer la visibilité et faire performer les projets.
            </p>
            <p className="text-muted leading-relaxed">
              Mon but est de proposer des recommandations concrètes, directement exploitables. Je porte une attention particulière aux tendances actuelles et aux codes culturels, afin de créer des prises de parole pertinentes et engageantes.
            </p>
          </div>

          <div>
            <div className="bg-panel border border-line p-8 rounded">
              <h3 className="font-display text-accent-bright font-bold mb-6">Double expertise</h3>
              <ul className="space-y-4 text-muted">
                <li className="flex items-start">
                  <span className="text-accent mr-3 font-bold">•</span>
                  <span>Communication stratégique et création de contenu</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 font-bold">•</span>
                  <span>Direction artistique et image de marque</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 font-bold">•</span>
                  <span>Mannequinat et compréhension des enjeux visuels</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 font-bold">•</span>
                  <span>Production digitale et événementielle</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="font-display text-accent text-2xl font-bold mb-8">Clients et partenaires</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['Renault', 'Grand Optical', 'Waïv', 'Mawada Couture', 'No Suka Bols', 'Gencyy'].map((client) => (
              <div key={client} className="flex items-center justify-center h-24 bg-panel border border-line rounded">
                <span className="text-muted font-semibold">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
