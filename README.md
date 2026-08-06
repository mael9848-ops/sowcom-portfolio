# GB[README.md](https://github.com/user-attachments/files/30786307/README.md)
# Réponse automatique aux avis Google — SP Agency

Système de réponse automatique aux avis Google Business Profile.
- Avis **≥ 4★** → réponse générée et publiée automatiquement (voix de marque, délai anti-robot).
- Avis **< 4★** → brouillon envoyé par email au directeur du centre, publication manuelle.

Multi-centres, comptes Google séparés. Conçu pour un déploiement pilote (1 centre)
puis duplication.

---

## ⚠️ Prérequis bloquant : accès à l'API

L'API Google Business Profile est en **accès restreint** (quota à 0 par défaut).
**À FAIRE EN PREMIER, aujourd'hui** (délai de validation : quelques jours à 2 semaines) :

1. Créer un projet sur https://console.cloud.google.com
2. Activer les API :
   - Google My Business API
   - My Business Account Management API
   - My Business Business Information API
3. Remplir le formulaire *Request access* (Business Profile APIs).
4. Créer des identifiants **OAuth 2.0** (type Desktop) → récupérer `client_id` + `client_secret`.

Rien ne fonctionne tant que le quota n'est pas accordé (erreurs 403 sinon).

---

## Installation

```bash
pip install -r requirements.txt
cp .env.example .env      # puis remplir .env
set -a && source .env && set +a
```

## Mise en route d'un centre (à répéter par centre)

1. **Autoriser** (le compte qui gère la fiche doit être connecté) :
   ```bash
   python oauth_setup.py
   ```
   → copie le `refresh_token` affiché dans `.env` (ex: `RT_SMILE_PILOTE`).

2. **Récupérer l'identifiant de la fiche** :
   ```bash
   set -a && source .env && set +a
   python list_locations.py smile_world_pilote
   ```
   → copie le `location_name` affiché dans `config.py` (champ `location_name`).

3. **Vérifier la config** dans `config.py` : email directeur, marque, label.

## Test à blanc (ne publie/n'envoie RIEN)

```bash
python main.py --dry-run
```
Affiche les réponses qui SERAIENT publiées et les brouillons directeurs.
Vérifie le ton, la variété, la pertinence AVANT d'activer le réel.

## Test réel immédiat (sans délai)

```bash
python main.py --now
```

## Production (avec délai anti-robot)

```bash
python main.py
```

## Automatisation (cron, toutes les 3h)

```cron
0 */3 * * * cd /chemin/gmb_autoreply && set -a && . ./.env && set +a && /usr/bin/python3 main.py >> run.log 2>&1
```

---

## Ajouter un centre en production

Dans `config.py`, dupliquer un bloc dans `CENTRES` avec :
- une nouvelle clé (ex: `smile_world_creteil`)
- `brand` = la bonne enseigne (voir `prompts.py`)
- son propre `refresh_token` (variable d'env dédiée)
- son `location_name`, `directeur_email`, `directeur_nom`

Puis refaire les étapes 1-2 pour ce centre.

## Ajouter une enseigne (nouvelle voix de marque)

Dans `prompts.py`, ajouter une entrée dans `BRAND_PROMPTS`.

---

## Réglages utiles (`config.py`)

- `AUTO_THRESHOLD` : seuil auto/humain (défaut 4).
- `DELAY_MIN` / `DELAY_MAX` : fenêtre du délai aléatoire avant publication.
- `CLAUDE_MODEL` : modèle de génération (Haiku = éco + suffisant).

## Sécurité

- Ne jamais committer `.env` ni les refresh_tokens.
- Un refresh_token peut expirer (mot de passe changé, accès révoqué) :
  le script le signale, le directeur doit alors ré-autoriser via `oauth_setup.py`.

## Structure

| Fichier             | Rôle                                             |
|---------------------|--------------------------------------------------|
| `config.py`         | Centres, seuils, secrets (via env)               |
| `prompts.py`        | Voix de marque par enseigne                      |
| `oauth_setup.py`    | Autorisation OAuth (1×/centre)                   |
| `list_locations.py` | Récupère le location_name (1×/centre)            |
| `gmb_api.py`        | Appels API Google (avis, réponses)               |
| `claude_client.py`  | Génération des réponses                          |
| `notify.py`         | Email directeur (avis négatifs)                  |
| `storage.py`        | Déduplication SQLite                             |
| `main.py`           | Orchestrateur (à mettre en cron)                 |
