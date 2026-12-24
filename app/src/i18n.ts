import type { Category, Lang, Text } from './model.ts';

const fr = {
  skip: 'Aller au contenu',
  brand: 'Protocol',
  brandTag: 'Les protocoles, paquet par paquet',
  progress: 'Progression',
  lessons: 'Leçons',
  searchLessons: 'Rechercher un protocole',
  noLessonsFound: 'Aucune leçon trouvée.',
  openLessons: 'Toutes les leçons',
  close: 'Fermer',
  theme: 'Changer de thème',
  language: 'Langue',
  level1: 'Débutant', level2: 'Intermédiaire', level3: 'Avancé',
  viewNetwork: 'Réseau', viewSequence: 'Séquence', viewBoth: 'Les deux',
  views: 'Vue',
  play: 'Lecture', pause: 'Pause', next: 'Étape suivante', previous: 'Étape précédente', restart: 'Recommencer',
  speed: 'Vitesse',
  timeline: 'Chronologie',
  step: 'Étape',
  of: 'sur',
  inspector: 'Inspecteur de paquet',
  layers: 'Couches',
  xray: 'Rayons X du paquet',
  xrayHint: 'Sélectionnez une couche pour repérer ses octets.',
  bytes: 'Octets',
  bytesHint: 'Survolez ou sélectionnez une couche, un champ ou un octet.',
  offset: 'Position',
  length: 'Taille',
  encrypted: 'Chiffré : seuls l’émetteur et le destinataire peuvent lire ces octets.',
  lost: 'Perdu en route',
  sentBy: 'De',
  sentTo: 'à',
  observed: 'Paquet tel qu’il circule sur le premier lien emprunté. Adresses de documentation, valeurs reconstituées octet par octet.',
  shortcuts: 'Espace : lecture · ← → : étapes · 1 2 3 : vues',
  log: 'Journal des paquets', logTime: 'Temps (s)', logSource: 'Source', logDestination: 'Destination', logProtocol: 'Protocole', logInfo: 'Info', logSize: 'Taille',
  readMore: 'Lire la suite', readLess: 'Réduire',
  done: 'Terminé',
  start: 'Commencer',
  footer: 'Protocol.techsentinel.fr · simulations pédagogiques, pas des captures réelles.',
  cat_foundations: 'Fondations', cat_services: 'Services réseau', cat_web: 'Web et sécurité',
  cat_mail: 'Messagerie', cat_remote: 'Accès distant et fichiers', cat_routing: 'Routage dynamique'
};
type Key = keyof typeof fr;
const en: Record<Key, string> = {
  skip: 'Skip to content',
  brand: 'Protocol',
  brandTag: 'Network protocols, packet by packet',
  progress: 'Progress',
  lessons: 'Lessons',
  searchLessons: 'Search protocols',
  noLessonsFound: 'No matching lessons.',
  openLessons: 'All lessons',
  close: 'Close',
  theme: 'Switch theme',
  language: 'Language',
  level1: 'Beginner', level2: 'Intermediate', level3: 'Advanced',
  viewNetwork: 'Network', viewSequence: 'Sequence', viewBoth: 'Both',
  views: 'View',
  play: 'Play', pause: 'Pause', next: 'Next step', previous: 'Previous step', restart: 'Start over',
  speed: 'Speed',
  timeline: 'Timeline',
  step: 'Step',
  of: 'of',
  inspector: 'Packet inspector',
  layers: 'Layers',
  xray: 'Packet X-Ray',
  xrayHint: 'Select a layer to highlight its bytes.',
  bytes: 'Bytes',
  bytesHint: 'Hover or select a layer, field or byte to connect them.',
  offset: 'Offset',
  length: 'Size',
  encrypted: 'Encrypted: only the sender and the recipient can read these bytes.',
  lost: 'Lost on the way',
  sentBy: 'From',
  sentTo: 'to',
  observed: 'The packet as it travels on the first link it takes. Documentation addresses, values rebuilt byte by byte.',
  shortcuts: 'Space: play · ← →: steps · 1 2 3: views',
  log: 'Packet log', logTime: 'Time (s)', logSource: 'Source', logDestination: 'Destination', logProtocol: 'Protocol', logInfo: 'Info', logSize: 'Size',
  readMore: 'Read more', readLess: 'Show less',
  done: 'Done',
  start: 'Start',
  footer: 'Protocol.techsentinel.fr · learning simulations, not real captures.',
  cat_foundations: 'Foundations', cat_services: 'Network services', cat_web: 'Web and security',
  cat_mail: 'Email', cat_remote: 'Remote access and files', cat_routing: 'Dynamic routing'
};
const dictionaries: Record<Lang, Record<Key, string>> = { fr, en };

let current: Lang = 'fr';
export const setLang = (lang: Lang): void => { current = lang; };
export const lang = (): Lang => current;
export const t = (key: Key): string => dictionaries[current][key];
export const tx = (text: Text | string): string => typeof text === 'string' ? text : text[current];
export const category = (c: Category): string => t(`cat_${c}`);
export const keys = Object.keys(fr) as Key[];
export { dictionaries };
