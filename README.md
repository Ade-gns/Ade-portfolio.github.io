# 🖥️ Portfolio — Adelphe Borges-Silva

> Portfolio personnel développé dans le cadre de la validation du **BTS SIO option SISR** à H3 Hitema (Paris), en alternance.

---

## 👤 À propos

Je suis **Adelphe Borges-Silva**, technicien informatique en alternance chez **Fiducial** (Courbevoie), avec plus de 6 ans d'expérience terrain dans le support, l'administration système et la gestion de parcs informatiques.

- 🔗 [LinkedIn](https://linkedin.com/in/ad%C3%A8lphe-borges-silva-b45936316)
- 💻 [GitHub](https://github.com/Ade-gns)

---

## 🎓 Formation

| Diplôme | Établissement | Année |
|---|---|---|
| BTS SIO – Option SISR | H3 Hitema, Paris | 2024 – 2026 |
| Bac Pro Systèmes Numériques | Lycée la Tourelle, Sarcelles | 2017 – 2020 |

---

## 💼 Expériences

### Fiducial — *Technicien Support de proximité* *(Sept. 2025 – présent)*
- Support de proximité et assistance technique à distance
- Déploiement et gestion de postes (PDQ, GLPI)
- Gestion de tickets

### AXA France — *Technicien Support Informatique* *(Avr. – Sept. 2025)*
- Migration et enrôlement d'appareils mobiles (iPad, iPhone) via MDM
- Support à distance et assistance technique
- Gestion de postes (Intune)

### JDC – Aubervilliers — *Technicien Informatique* *(Sept. 2024 – Mars 2025)*
- Paramétrage de périphériques (imprimantes, scanners)
- Installation et configuration de solutions de sécurité
- Support à distance (TeamViewer), déploiement et migration de postes

### Lycée François Rabelais – Dugny — *Assistant d'Éducation & Référent Informatique* *(Sept. 2022 – Août 2024)*
- Encadrement, gestion administrative et support technique
- Formation des étudiants et du personnel, distribution de PC
- Gestion de l'Active Directory

### Mairie de Gonesse — *Technicien Informatique DSI* *(Sept. 2020 – Août 2022)*
- Administration, maintenance et support du parc informatique
- Assistance technique et gestion des incidents
- Déploiement d'applications métiers et outils collaboratifs
- Sécurisation des systèmes et participation aux projets d'évolution du SI

---

## 🛠️ Compétences techniques

| Catégorie | Outils / Technologies |
|---|---|
| Systèmes | Windows 11, Linux, macOS, Windows Server |
| Administration | Active Directory, Intune (MDM), Workspace One |
| Réseaux | Gestion des réseaux LAN/WAN, sécurité informatique |
| Support | GLPI, PDQ, TeamViewer, ticketing |
| Monitoring | Grafana |
| Reporting | Power BI |
| Mobilité | Enrôlement MDM (iPad, iPhone) |

---

## 🧭 Contenu du site

Une seule page avec ancres : **Accueil · Formation · Profil · Outils · Projets · Épreuve E5 · Veille**.

- **Projets** : procédures et comptes rendus en PDF, ouverts depuis chaque carte
  - TP Linux – Administration Debian (`TP_Debian_Marvel_v2.pdf`)
  - GLPI – Installation, migration, GLPI Agent et phpMyAdmin (`GLPI_Installation_Migration_GLPI_Agent_phpMyAdmin.pdf`)
- **Épreuve E5** : tableau de synthèse des réalisations professionnelles (session 2026), téléchargeable en `.xlsx`
- **CV** : téléchargeable depuis l'accueil (`mon_CV.pdf`)

---

## 📂 Structure du projet

```
portfolio/
├── index.html                  # Page principale (portfolio)
├── Carte Dev.html              # Carte de dresseur interactive
├── Pixel Sky.html              # Ciel pixel art animé (prototype autonome)
├── script.js                   # Scripts et interactions de la page principale
├── css/
│   ├── style.css               # Styles de la page principale
│   ├── nocturne.css            # Tokens du design system Nocturne (Carte Dev)
│   └── carte-dev.css           # Styles de la Carte Dev
├── js/
│   ├── carte-dev.js            # Carte Dev : inclinaison holo, ciel, API GitHub
│   └── tweaks-panel.jsx        # Panneau de réglages React (utilisé par Pixel Sky)
├── assets/                     # Avatar de la Carte Dev
├── logos/                      # Icônes des technologies
├── previews/                   # Aperçus des documents PDF
├── *.pdf                       # Procédures, comptes rendus et CV
├── Epreuve-E5-Tableau_de_synthese.xlsx
└── README.md
```

---

## ✨ Carte Dev

Page dédiée inspirée des cartes Pokémon, accessible depuis le menu principal. Construite sur le design system **Nocturne**, en HTML/CSS/JS statique (sans React ni build).

- **Carte collector** avec effet holographique et inclinaison 3D au survol
- **Attaques** : les 2 derniers dépôts GitHub publics (hors forks), avec langage, description et étoiles
- **Activité GitHub** : calendrier des contributions des 12 derniers mois, séries en cours et record, nombre de dépôts, étoiles, abonnés et langage principal
- **Fond Pixel Sky** : ciel animé en pixel art (canvas) avec nuages, étoiles et lune ou soleil ; respecte le réglage « réduire les animations »
- **Passions** : jeux vidéo, musique, open source

Les réglages se font via les constantes en haut de `js/carte-dev.js` :

| Constante | Rôle |
|---|---|
| `SKY_PALETTE` | `nocturne` (par défaut) · `night` · `dawn` · `sunset` · `day` · `mint` |
| `CELESTIAL` | `moon` · `sun` · `none` |
| `CLOUD_SPEED` / `CLOUD_DENSITY` | Vitesse et nombre de nuages |
| `PIXEL_SIZE` | Taille d'un pixel du ciel à l'écran |
| `SCANLINES` | Effet écran CRT |
| `HOLO` / `TILT` | Intensité holographique et inclinaison max de la carte |

Données externes : [API GitHub](https://docs.github.com/rest) et [github-contributions-api](https://github-contributions-api.jogruber.de) (repli sur une image ghchart si elle ne répond pas).

---

## 🚀 Lancer le projet en local

```bash
git clone https://github.com/Ade-gns/Ade-portfolio.github.io.git
cd Ade-portfolio.github.io
# Servir via un serveur HTTP local (requis pour les appels API)
python3 -m http.server 8000
# Ouvrir http://localhost:8000 dans le navigateur
```

> Un serveur HTTP local est recommandé pour les requêtes API GitHub.

---

## 🛠️ Stack technique

| Couche | Technologie |
|---|---|
| Structure | HTML5 sémantique |
| Styles | CSS3 (custom properties, grid, glassmorphism), design system Nocturne |
| Interactivité | JavaScript vanilla (React 18 + Babel uniquement pour le prototype Pixel Sky) |
| Animations | Canvas 2D (pixel sky), CSS 3D transforms |
| Données | GitHub REST API, github-contributions-api |
| Hébergement | GitHub Pages |

Aucune dépendance npm — tout fonctionne sans build step.

---

## 📌 Objectif du portfolio

Ce portfolio a été conçu pour :
- Présenter mon parcours et mes compétences en informatique
- Valider le diplôme **BTS SIO SISR**
- Servir de vitrine professionnelle pour mes futures candidatures

---

*Développé par Adelphe Borges-Silva — 2026*
