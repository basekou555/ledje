/* ════════════════════════════════════════════════════════════════
   La zone de livraison — « on livre ici » ou « pas encore ».

   Extrait de Commander.tsx le 2026-12-30, quand la ville est devenue le
   PREMIER champ de la page et que la réponse est devenue immédiate. Avant,
   un test de sous-chaîne suffisait : il avertissait sans rien promettre.
   « On livre ici », c'est une promesse — donc :
   — on compare des NOMS ENTIERS (« Lyons-la-Forêt » n'est pas Lyon) ;
   — toute la Métropole de Lyon est listée, plus Genas et Chassieu, qui
     étaient déjà acceptées ;
   — un nom qui existe aussi loin de Lyon (Grigny dans l'Essonne) demande
     le code postal au lieu de deviner.

   ⚠️ Inchangé depuis le 16/10 : tout code postal en 69 est accepté, donc
   aussi le nord du Rhône. À resserrer si Basekou le décide.
   ════════════════════════════════════════════════════════════════ */

export type StatutZone = 'vide' | 'ici' | 'code' | 'ailleurs'

const COMMUNES = [
  'lyon', 'villeurbanne', 'bron', 'venissieux', 'caluire', 'oullins',
  'pierre benite', 'vaulx en velin', 'decines', 'meyzieu', 'jonage',
  'saint fons', 'saint priest', 'tassin', 'ecully', 'rillieux', 'genas',
  'chassieu', 'mions', 'corbas', 'feyzin', 'solaize', 'irigny', 'vernaison',
  'givors', 'saint genis laval', 'saint genis les ollieres',
  'sainte foy les lyon', 'la mulatiere', 'charbonnieres les bains',
  'marcy l etoile', 'la tour de salvagny', 'dardilly', 'limonest', 'lissieu',
  'champagne au mont d or', 'saint didier au mont d or',
  'saint cyr au mont d or', 'saint germain au mont d or',
  'saint romain au mont d or', 'collonges au mont d or',
  'couzon au mont d or', 'poleymieux', 'curis au mont d or',
  'albigny sur saone', 'neuville sur saone', 'fleurieu sur saone',
  'rochetaillee sur saone', 'fontaines sur saone', 'fontaines saint martin',
  'cailloux sur fontaines', 'sathonay', 'genay', 'montanay', 'quincieux',
]

/* Le même nom existe ailleurs en France : on demande le code postal. */
const AMBIGUES = [
  'grigny', 'francheville', 'craponne', 'charly', 'neuville', 'vaulx',
  'fontaines', 'sainte foy', 'saint genis', 'collonges', 'charbonnieres',
]

function normaliser(texte: string): string {
  return texte
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\bst\b/g, 'saint')
    .replace(/\bste\b/g, 'sainte')
    .trim()
}

const contient = (texte: string, noms: string[]) =>
  noms.some(n => ` ${texte} `.includes(` ${n} `))

export function statutZone(saisie: string): StatutZone {
  const t = normaliser(saisie)
  const code = t.match(/\b\d{5}\b/)?.[0]
  // Le code postal tranche toujours, même contre le nom.
  if (code) return code.startsWith('69') ? 'ici' : 'ailleurs'
  if (t.length < 3 || /^\d+$/.test(t)) return 'vide'
  // Saint-Priest-en-Jarez est dans la Loire.
  if (/\bsaint priest [a-z]/.test(t)) return 'code'
  if (contient(t, COMMUNES)) return 'ici'
  if (contient(t, AMBIGUES)) return 'code'
  // Saisie en cours (« Vill », « Saint ») : on n'a pas encore de réponse.
  if (COMMUNES.some(n => n.startsWith(t))) return 'vide'
  return 'ailleurs'
}

/* « à Toulouse ». Un code postal, ou un nom à article (« Le Mans »), ne se
   met pas derrière « à » : on dit alors « chez toi ». */
export function lieu(saisie: string): { nom: string; a: string } {
  const v = saisie.trim().replace(/\s+/g, ' ')
  if (!v || /\d/.test(v) || /^les?\s/i.test(v) || v.length > 24) {
    return { nom: 'chez toi', a: 'chez toi' }
  }
  const nom = v.charAt(0).toUpperCase() + v.slice(1)
  return { nom, a: `à ${nom}` }
}
