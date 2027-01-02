/* ════════════════════════════════════════════════════════════════
   Ce qui rassure — dates de dégustation, vidéo, avis (2026-12-30).

   ⛔ RIEN NE S'INVENTE ICI. Une liste vide n'affiche AUCUN bloc sur le
   site : on préfère un bloc absent à une date ou un avis d'exemple.
   — DEGUSTATIONS : dates confirmées par Basekou. Une date passée disparaît
     toute seule.
   — VIDEO : le chemin d'un fichier dans /public, quinze secondes environ.
   — AVIS : mots exacts, avec l'accord écrit de la personne. Aucun avis qui
     parle d'un effet sur le corps (docs/01_adn/conformite.md).
   ════════════════════════════════════════════════════════════════ */

export type Degustation = {
  jour: string      // AAAA-MM-JJ
  lieu: string
  horaires: string
  adresse: string   // sert au lien vers le plan
}
export type AvisPublie = { texte: string; prenom: string; ville: string }

const DEGUSTATIONS: Degustation[] = []
const VIDEO = ''
const AVIS: AvisPublie[] = []

/* Faux contenus pour juger la mise en page, sur un poste de développement
   seulement (`?exemple=1`). `import.meta.env.DEV` vaut false au build : ces
   lignes ne partent ni en production ni sur un aperçu Vercel. */
const EXEMPLE =
  import.meta.env.DEV && new URLSearchParams(window.location.search).get('exemple') === '1'

export const degustations: Degustation[] = (
  EXEMPLE
    ? [
        { jour: '2027-01-17', lieu: 'EXEMPLE — un marché', horaires: 'De 9 h à 13 h', adresse: 'Lyon' },
        { jour: '2027-01-24', lieu: 'EXEMPLE — une fête d’école', horaires: 'De 14 h à 18 h', adresse: 'Villeurbanne' },
      ]
    : DEGUSTATIONS
)
  .filter(d => new Date(`${d.jour}T23:59:59`) >= new Date())
  .sort((a, b) => a.jour.localeCompare(b.jour))

export const video = VIDEO
export const avis: AvisPublie[] = EXEMPLE
  ? [{ texte: 'EXEMPLE — les mots exacts d’un client iront ici.', prenom: 'Prénom', ville: 'Ville' }]
  : AVIS

/* Paroles entendues, rapportées par Basekou le 02/01/2027 (16h47). Ce ne sont
   PAS des avis clients : ni nom, ni étoile, et le site dit qu'elles ont été
   entendues. ⛔ Une parole par ligne, sans l'embellir ni en coller deux
   ensemble ; jamais un mot sur le corps ou la santé. */
export const paroles: string[] = [
  'Je m’attendais pas à ça.',
  'Ça a vraiment le goût du miel.',
  'C’est vraiment bon.',
]

/* Aboubakr, en goûtant en direct (live du 05/12/2026, de 30:37 à 30:40, mots
   relus dans la transcription du live). ⛔ Son nom sur le site demande SON
   accord : sans lui, mettre `null` avant toute mise en ligne. Ne jamais
   reprendre la suite du live, qui parle de santé et de sport. */
export const paroleSignee: { texte: string; qui: string } | null = {
  texte: 'Les gars, honnêtement, c’est bon. C’est validé.',
  qui: 'Aboubakr, en goûtant en live',
}
