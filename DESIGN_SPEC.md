# MouaDev — Design Spec & Source de Vérité

> Ce document est la référence unique pour le copywriting, le design system et
> l'architecture du site. Toute session de build doit le lire avant de coder.
> Dernière mise à jour : 2026-07 (restructuration copywriting + system design).

---

## 1. Positionnement & voix

**Pitch directeur :**
> Vous n'achetez pas un site. Vous investissez dans un moteur de croissance.

- **Qui** : MouaDev — praticien indépendant senior. Précision *data science*,
  exécution *full-stack* (Next.js, Supabase, IA). Un seul interlocuteur,
  entièrement responsable du résultat.
- **Voix** : première personne (« je »), ROI-first, direct, chaleureux.
  Blend : logique résultats de Webyone + chaleur humaine de MadeByShape.
  Jamais de « offre limitée » / urgence artificielle (anti-pattern MaSolide).
- **Langue** : français (préparer un futur EN via contenu externalisé).
- **Pricing** : AUCUN prix affiché. Modèles d'accompagnement sans chiffres.

**Références analysées** (2026-07) :
- https://madebyshape.co.uk/ — référence visuelle principale, personnalité,
  section « l'IA parle de nous », boutique-by-choice.
- https://www.webyone.com/fr — gabarit fiches services, méthode numérotée,
  témoignages chiffrés, stats bar, répétition CTA.
- https://www.masolide.com/ — périmètre des services (ce que MouaDev fait),
  stack grid, sobriété.

---

## 2. Architecture de la page (14 sections, ordre narratif)

Arc : *accroche → preuve → offre → méthode → réassurance → action*.

| #  | Section (id)     | Composant           | Phase | Rôle |
|----|------------------|---------------------|-------|------|
| 1  | `hero`           | `Hero`              | P1    | Promesse ROI + CTA |
| 2  | `stats`          | `StatsBar`          | P1    | Preuve chiffrée (4 KPI, count-up) |
| 3  | `clients`        | `LogoWall`          | P1    | Réassurance sociale |
| 4  | `services`       | `ServicesGrid`      | P1    | Les 6 services (§3) |
| 5  | `work`           | `WorkGrid`          | P1    | Case studies (9 projets) |
| 6  | `testimonial`    | `FeatureTestimonial`| P2    | Citation vedette chiffrée |
| 7  | `process`        | `ProcessTimeline`   | P2    | 5 étapes numérotées |
| 8  | `stack`          | `StackGrid`         | P2    | Autorité technique |
| 9  | `engagement`     | `EngagementModels`  | P1    | 3 modèles, sans prix |
| 10 | `marquee`        | `Marquee`           | P2    | « Travaillons ensemble » défilant |
| 11 | `blog`           | `BlogCarousel`      | P2    | Notes de terrain |
| 12 | `ai`             | `AiAbout`           | P2    | « Demandez à l'IA » |
| 13 | `faq`            | `FaqAccordion`      | P1    | Lever les objections |
| 14 | footer + sticky  | `Footer`, `StickyContact` | fait | Conversion permanente |

### Copy validé par section

- **Hero** — surtitre : `{ développement web data-driven }` ·
  H1 : **« Je conçois, code et déploie des moteurs web qui composent votre ROI. »** ·
  sous-titre : *Vous n'achetez pas des prestations — vous investissez dans un
  système qui compose dans le temps. Précision data science, exécution
  full-stack : Next.js, Supabase, IA. Un seul interlocuteur, pleinement
  responsable.* · CTA : **Démarrer un projet** / **Voir les réalisations**
- **Stats** — 4 KPI : projets livrés · perf. moyenne Lighthouse · années
  d'expérience · délai de réponse. (chiffres réels à fournir)
- **Services** — titre : **« Accélérer votre croissance »** (§3)
- **Work** — titre : **« Des résultats, pas des maquettes »** — carte :
  client · livrable · année · résultat chiffré.
- **Testimonial** — citation chiffrée (ex. « +300 % de trafic qualifié en
  6 mois ») + nom, poste, structure.
- **Process** — titre : **« Comment on travaille ensemble »** —
  1 Diagnostic · 2 Architecture · 3 Build · 4 Mesure · 5 Itération.
- **Stack** — titre : *L'outillage qui tient la charge.*
- **Engagement** — titre : **« Choisissez votre façon d'avancer »** —
  Projet au forfait · Sprint (2–4 sem.) · Accompagnement continu (retainer).
  Chaque carte : à qui ça s'adresse + CTA « En discuter ». Sans prix.
- **Marquee** — « Travaillons ensemble · » en boucle.
- **AI** — titre : **« Vous ne me croyez pas ? Demandez à l'IA. »**
- **FAQ** — objections : délais, propriété du code, maintenance, techno,
  démarrage, suivi.

---

## 3. Les 6 services (copy final validé)

Gabarit : **Nom · Accroche bénéfice · 4 sous-prestations · CTA-bénéfice**.

1. **Création de sites web** — *Des sites conçus pour convertir, pas seulement
   pour exister. Design sur-mesure, performance <1s, SEO intégré et code que
   vous possédez.* — Site vitrine haute performance · Site e-commerce ·
   Landing page de conversion · Refonte & migration —
   CTA : *Transformer les visiteurs en clients →*
2. **Publicité en ligne (Ads)** — *Des campagnes Google & Meta pilotées à la
   donnée. Chaque euro investi est tracké, optimisé et rattaché à un résultat
   concret — pas à des impressions.* — Google Ads (Search / Perf. Max) ·
   Meta Ads (Facebook / Instagram) · Remarketing & tracking · A/B testing &
   optimisation ROAS — CTA : *Lancer des campagnes rentables →*
3. **Référencement naturel (SEO)** — *Une base SEO technique solide pour capter
   un trafic qualifié de façon durable — sans dépendre du budget pub.* —
   SEO technique (Core Web Vitals) · SEO local · Audit & stratégie de contenu ·
   Rédaction optimisée — CTA : *Être trouvé sur Google →*
4. **Sécurité & maintenance** — *Votre moteur web tourne 24/7, sans surprise.
   Surveillance continue, mises à jour critiques et disponibilité garantie.* —
   Monitoring & uptime · Mises à jour & correctifs de sécurité · Sauvegardes
   automatisées · Support prioritaire — CTA : *Sécuriser votre présence →*
5. **Développement d'applications web** — *Quand un site ne suffit plus : des
   applications métier et SaaS sur-mesure, performantes, sécurisées et
   évolutives pour digitaliser votre activité.* — Application métier sur-mesure ·
   Plateforme SaaS · Espace client / back-office · Intégrations API & Supabase —
   CTA : *Digitaliser votre activité →*
6. **Data, IA & automatisations** — *Là où les autres s'arrêtent au site, je
   transforme vos données en décisions et vos tâches répétitives en
   automatisations. Précision data science, exécution full-stack.* —
   Dashboards & analytics sur-mesure · Automatisations (workflows, IA) ·
   Modèles prédictifs / scoring · Assistants & agents IA —
   CTA : *Exploiter vos données →*

---

## 4. Design system

### Tokens (source : `app/globals.css`, Tailwind v4 `@theme`)
- **Accent** : `brand-orange-500 #e8642a` (+ 600 `#d65a2e`, 700 `#b8441c`)
- **Fond clair** : `brand-cream-100 #fbefea` (50 `#fdf6f2`, 200 `#f3dfd5`)
- **Encre** : `brand-ink-900 #000` (700 `#2d2d2d`, 800 `#212121`)
- **Sémantiques** : `--color-background/foreground/muted/border` — basculés
  par `.dark` (classe sur `<html>`, persistée `localStorage mouadev-theme`)
- **Fonts** : Space Grotesk (sans, 300–700) · JetBrains Mono (mono, 400–700)
- **Breakpoint bonus** : `4xl = 120rem`

### Patterns visuels établis
- Surtitres en mono : `font-mono text-xs uppercase tracking-[0.2em]` orange,
  format `{ section }`.
- Underline animé `.link-wipe` (wipe orange, cubic-bezier signature
  `0.135, 0.9, 0.15, 1`).
- Micro-animations existantes : `.cursor-blink`, `.spin-slow`, sticky contact
  rotatif.
- `prefers-reduced-motion` : TOUT est désactivé (déjà global dans le CSS —
  à respecter dans GSAP aussi via `gsap.matchMedia`).

### Animation
- **Lenis** (smooth scroll, déjà en provider) + **GSAP ScrollTrigger** pour les
  reveals de section. **framer-motion** pour micro-interactions de composants.
- Un seul vocabulaire de reveal (fade + translateY léger, stagger sur grilles).
- Assets visuels premium (3D, vidéos hero) : générables via Higgsfield MCP
  (image → `generate_3d` GLB, vidéos). À intégrer en `next/image`/vidéo
  optimisée, jamais de dépendance runtime externe.

---

## 5. Architecture technique

- **Stack** : Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 ·
  GSAP · framer-motion · Lenis · lucide-react.
  ⚠️ Next.js 16 = breaking changes : lire `node_modules/next/dist/docs/`
  avant d'utiliser une API (cf. AGENTS.md).
- **Contenu = données** : tout copy dans `lib/content/*.ts`, typé
  (`Service`, `CaseStudy`, `ProcessStep`, `EngagementModel`, `Faq`,
  `Stat`, `StackItem`, `Testimonial`). Zéro texte en dur dans les composants.
  ```
  lib/content/ : site.ts · hero.ts · services.ts · stats.ts · process.ts ·
                 work.ts · testimonials.ts · engagements.ts · stack.ts · faq.ts
  ```
- **Composants sections** dans `components/sections/` (un fichier par section
  du tableau §2). Server Components par défaut ; `"use client"` uniquement si
  interaction/animation le requiert.
- **Existant à conserver** : `Header`, `Footer`, `StickyContact`,
  `ThemeProvider`, `LenisProvider`, `Logo`, `PillButton`, `SvgFilters`,
  `ThemeToggle`, `useScrollDirection`, `lib/utils.ts (cn)`.

---

## 6. Plan de build

- **Phase 0 — Fondations** : `lang="fr"` + metadata FR dans `layout.tsx` ;
  création de `lib/content/` complet typé.
- **Phase 1 — Conversion** : Hero · StatsBar · LogoWall · ServicesGrid ·
  WorkGrid · EngagementModels · FaqAccordion.
- **Phase 2 — Preuve & personnalité** : ProcessTimeline · FeatureTestimonial ·
  Marquee · StackGrid · AiAbout · BlogCarousel.
- **Phase 3 — Qualité** : animations unifiées + reduced-motion ; SEO technique
  (JSON-LD `ProfessionalService` + `FAQPage`, sitemap, robots, OG image) ;
  a11y (clavier, ARIA, contrastes) ; perf (next/image, Lighthouse ≥ 95) ;
  responsive mobile-first.
- **Phase 4 — Mise en ligne** : formulaire contact fonctionnel (server action
  ou Supabase) ; vérification complète en vrai navigateur ; déploiement Vercel
  + domaine mouadev.com + analytics.

### À fournir par Moua (non bloquant pour démarrer)
- [ ] 4 chiffres réels pour la StatsBar
- [ ] 9 projets (nom, visuel, résultat chiffré) + logos clients
- [ ] 1–3 témoignages réels (citation chiffrée, nom, poste)
- [ ] Coordonnées de contact définitives (email pro, réseaux)
