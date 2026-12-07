'use client';

import { FormEvent, useState } from 'react';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      company: formData.get('company'),
      projectType: formData.get('projectType'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitted(true);
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="py-20 bg-dark border-t border-line px-5">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-display text-accent text-4xl font-bold mb-4 text-center">Contact</h2>
        <p className="text-muted text-center mb-12">
          Un projet de communication, un événement, un shooting ? Parlons-en.
        </p>

        {submitted && (
          <div className="bg-accent/20 border border-accent text-accent p-4 rounded mb-6 text-center">
            ✓ Message envoyé avec succès !
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 bg-panel border border-line p-8 rounded">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Nom et prénom"
              required
              className="bg-dark border border-line px-4 py-3 rounded text-light placeholder-muted focus:border-accent focus:outline-none transition"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="bg-dark border border-line px-4 py-3 rounded text-light placeholder-muted focus:border-accent focus:outline-none transition"
            />
          </div>

          <div>
            <input
              type="text"
              name="company"
              placeholder="Entreprise"
              className="w-full bg-dark border border-line px-4 py-3 rounded text-light placeholder-muted focus:border-accent focus:outline-none transition"
            />
          </div>

          <div>
            <select
              name="projectType"
              required
              className="w-full bg-dark border border-line px-4 py-3 rounded text-light focus:border-accent focus:outline-none transition"
            >
              <option value="">Type de projet</option>
              <option value="contenus">Contenus digitaux</option>
              <option value="evenementiel">Événementiel</option>
              <option value="graphique">Création graphique</option>
              <option value="shooting">Shooting & tournage</option>
              <option value="autre">Autre</option>
            </select>
          </div>

          <textarea
            name="message"
            placeholder="Décrivez votre projet..."
            rows={6}
            required
            className="w-full bg-dark border border-line px-4 py-3 rounded text-light placeholder-muted focus:border-accent focus:outline-none transition resize-none"
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent hover:bg-accent-bright text-white font-bold py-3 rounded transition disabled:opacity-50"
          >
            {loading ? 'Envoi en cours...' : 'Envoyer'}
          </button>
        </form>

        <div className="mt-12 text-center space-y-4">
          <p className="text-muted">Ou contactez directement :</p>
          <div className="space-y-2">
            <p>
              <a href="mailto:shainamodell@gmail.com" className="text-accent hover:text-accent-bright transition">
                shainamodell@gmail.com
              </a>
            </p>
            <p>
              <a href="mailto:ssowcomm@gmail.com" className="text-accent hover:text-accent-bright transition">
                ssowcomm@gmail.com
              </a>
            </p>
            <p>
              <a href="https://instagram.com/sowcomm" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-bright transition">
                @sowcomm
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
