## 10/11/2026 — Routage dynamique et revue des équipements (PR à valider)

- **Branche** : `feat/routing-protocol-labs-20261110`, créée depuis `main` (`64cdcd3b29762c29f88c395c058200335cfbe970`).
- **17 leçons prévues** : 14 existantes + **RIPv2**, **OSPFv2**, **BGP-4**, avec explications FR/EN et sous-parties interactives dans l’inspecteur. Catégorie « Routage dynamique ».
- Paquets source `app/src/packets/routing.ts` : RIP Request/Response sur UDP 520 (multicast, metric 16), OSPF Hello/DBD/LSR/LSU/LSAck sur IP 89 (checksum OSPF + LSA Fletcher-16), BGP OPEN/KEEPALIVE/UPDATE/WITHDRAW sur TCP 179. Chemins calculés par le moteur SVG existant et résumé du journal enrichi.
- **Topologies** : « Routeur de cœur » retiré des scénarios IP et ICMP (les étapes et TTL ont été ajustés). Les scènes de routage utilisent 3 routeurs Ethernet dessinés dans le style oblique 3D existant ; les adresses R1–R2 et R2–R3 sont valides sur leurs /30.
- **Pédagogie** : `docs/LESSONS_ROUTING.md` (principes, cours, exercices corrigés, limites), RFC dans `docs/PROTOCOL_REFERENCES.md`.
- **Tests ajoutés, NON exécutés** : invariants OSPF/RIP/BGP + topologies + E2E de présence des routeurs et inspecteurs. Important : ni typecheck, ni npm test, ni build, ni Playwright, ni revue en mouvement normal n’ont été exécutés ici. Aucune relance de GitHub Actions ni déploiement Coolify.
- **Avant fusion** : `cd app && npm ci && npm run typecheck && npm test && npm run build && npm run test:e2e`. Vérifier manuellement FR/EN, les 17 animations (notamment TCP/DHCP historiques, BGP route withdrawals, OSPF LSA et l’illustration des routeurs) en 1440/768/390 px ; tester l’iframe Campus et son paramètre `scenario=ospf`. Suivre `docs/RELEASE_GATES.md`.

---

## 06/11/2026 — Fusion de l'intégration Network Observatory

- **PR #9 fusionnée dans main** par squash : `9f018a62e67c92c6ad2e586a8de715a1dbc96a4a`.
- Le code est fusionné mais la recette npm, Playwright, accessibilité et le déploiement Coolify restent **non vérifiés** ; GitHub Actions non réactivées.
- Prochaine étape : déployer Protocol puis reconstruire Sentinel Campus avec `VITE_PROTOCOL_EMBED_BASE_URL=https://protocol.techsentinel.fr/`, sans fragment `#/`. Vérifier le laboratoire HTTP dans M090 en navigateur.
- Les mentions « PR brouillon / non fusionnée » ci-dessous décrivent l'état antérieur à cette fusion.

---

## 06/11/2026 — Intégration embarquée Sentinel Campus (branche non fusionnée)

- **PR #9 (brouillon)** : https://github.com/neosoda/Protocol/pull/9. Ne pas fusionner avant recette.
- **Base** : `main` au commit `a0b5524e91bc452812556e890b275820434813b0`. Branche : `feat/campus-embed-bridge-20261106`.
- **Implémenté en source** : mode `?embed=1&scenario=http`, paramètres langue/thème, disposition iframe sans changement du moteur SVG ni des 14 scénarios, messages `ready/progress`, commandes `hello/restore/pause/play/restart/theme/lang`, filtrage origine + fenêtre + ID/version.
- **Respect des étapes** : seules les étapes distinctes effectivement arrivées sont comptabilisées ; saut à la dernière étape insuffisant pour achever la simulation. Restauration des étapes déjà consultées fournie par Campus.
- **Tests ajoutés** : `app/tests/e2e/embed.spec.ts` ; documentation `docs/EMBED_CAMPUS.md`.
- **Vérification manquante** : `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, Playwright desktop/mobile, revue WCAG, et recette Docker/Coolify **non exécutés** depuis l'environnement GitHub distant.
- **Suite** : exécuter toute la recette, corriger les éventuelles anomalies avant fusion, déployer le mode embarqué, puis activer Campus avec le domaine réel. GitHub Actions non réactivées.

---

# PROJECT HANDOFF — Network Observatory v6 (2026-11-04)

## État

Branche `main`. L’application servie à `/` est **entièrement écrite pour ce projet** : moteur de lecture, 14 leçons bilingues (FR/EN), paquets encodés octet par octet, carte réseau animée, diagramme de séquence, inspecteur, icônes et image de partage. Plus aucun fichier précompilé ni ressource d’un autre site dans l’arbre.

- Entrée : `app/index.html` → `app/src/main.ts` (Vite).
- Langues : français et anglais uniquement (choix du propriétaire).
- Ancien laboratoire `/observatory/` supprimé ; l’URL redirige vers `/`.
- Docker : build Node 22 (typecheck, tests, build) puis Nginx. Voir `docs/DEPLOY_COOLIFY.md`.

## Mise en scène (v6.1)

- **Équipements illustrés** en volume (projection oblique), dessinés dans `app/src/views/devices.ts` : ordinateur, box, nuage, serveurs (badge DNS ou courrier), téléphone, point d'accès Wi-Fi. Diodes qui clignotent à l'envoi, rebond et onde à l'arrivée.
- **Caméra** : la scène s'ouvre zoomée sur l'émetteur, les équipements apparaissent quand un paquet les atteint et la vue s'élargit en douceur (`TopologyView.reveal`).
- **Paquets en étiquettes** : protocole, message, ports ; cadenas pour le chiffré ; chute barrée pour une perte.
- **Journal des paquets** (`app/src/views/log.ts`) qui se remplit en direct, avec numéros de séquence relatifs et résumé par protocole (`app/src/views/summary.ts`).
- **Séquence** : flèches dont la pente suit le nombre de sauts, libellés le long des flèches, horodatage simulé.
- Vue par défaut : Réseau.

## Vérifié

- `npm run typecheck`, `npm test` (21 tests), `npm run build` + contrôle d’artefact : OK en local.
- Navigateur (serveur Vite) : ordinateur 1440 × 900 et mobile 375 × 812, clair et sombre ; TCP (perte et retransmission), DNS, DHCP (diffusion), TLS 1.3, HTTP (lien champ ↔ octets) ; pas d’erreur console, pas de défilement horizontal.

## Non vérifié

- Build de l’image Docker (Docker absent du poste) et déploiement Coolify.
- Parcours complet de chaque leçon dans les deux langues ; Safari et Firefox.
- Audit d’accessibilité outillé (contrastes mesurés, lecteur d’écran).

## Suite possible

- Tests de bout en bout Playwright (`app/tests/e2e/`, configuration présente).
- Leçons supplémentaires (ARP, IPv6, QUIC/HTTP3, WebSocket) avec les mêmes encodeurs.

## V7 — Lot 0 (branche `feat/v7-lot0-stabilization`, 2026-11-05)

Base : `main` @ `a0b5524e91bc452812556e890b275820434813b0`.

Implémenté sur cette branche : recherche FR/EN insensible aux accents et filtrage par catégorie pour les 14 leçons ; désélection corrigée dans l'inspecteur HEX ; contrôles E2E couvrant recherche, paquets perdus TCP, correspondance champs/octets et mouvement réel ; script local de capture visuelle en six configurations et cinq protocoles.

**Validations restantes / blocages :** aucun test npm, typecheck, build, Playwright ou Docker ni capture baseline V7 n'a été exécuté dans cet environnement ; l'accès réseau sortant à GitHub depuis le conteneur est indisponible. Ne pas fusionner avant d'exécuter et réussir les contrôles de `docs/RELEASE_GATES.md` et d'inspecter les animations sans réduction du mouvement.

**Reprise :** lancer les commandes documentées, corriger les échecs, comparer captures avant/après TCP, DNS, DHCP, HTTP et TLS sur desktop/tablette/mobile, puis fusionner la PR si tous les critères passent. Ensuite, lot 1 UX/UI puis lot 2 moteur de simulation déterministe avec paquets réellement reconstruits. Déploiement Coolify : non déclenché.
