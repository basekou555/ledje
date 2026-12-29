// Relève les commentaires du compte Instagram de Lédjé, par l'accès officiel.
//
// ESSAI À BLANC : cette fonction LIT et RANGE. Elle n'envoie aucun message et
// ne contient aucun appel d'envoi. L'envoi sera une étape séparée, après
// l'accord de Basekou sur les textes et sur les résultats du tri.
//
// Seuls les commentaires de premier niveau sont relevés : les réponses entre
// commentaires (disputes, discussions) ne déclenchent jamais de message.
//
// Secrets (dashboard Supabase, jamais ici) :
//   INSTAGRAM_TOKEN      jeton du compte, valable 60 jours, à renouveler avant
//   COMMENTAIRES_SECRET  secret partagé avec la tâche planifiée

const API = 'https://graph.instagram.com/v26.0'
const TOKEN = Deno.env.get('INSTAGRAM_TOKEN') ?? ''
const SECRET = Deno.env.get('COMMENTAIRES_SECRET') ?? ''
const SUPABASE_URL = Deno.env.get('SUPABASE_URL') ?? ''
const SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''

// Dernières publications relues, et garde-fou de pagination par publication.
const NB_MEDIAS = 15
const MAX_PAGES = 10

type Media = { id: string; permalink?: string }
type Commentaire = {
  id: string
  text?: string
  username?: string
  timestamp?: string
  parent_id?: string
}
type Page<T> = { data?: T[]; paging?: { next?: string } }

function json(corps: unknown, status = 200) {
  return new Response(JSON.stringify(corps), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

/* Vrai si le commentaire ne contient ni lettre ni chiffre, dans aucune langue. */
function sansMot(texte: string) {
  // Les emojis « 1️⃣ » contiennent un vrai chiffre : on les retire d'abord.
  return !/[\p{L}\p{N}]/u.test(texte.replace(/[0-9#*]\uFE0F?\u20E3/gu, ''))
}

/* Le jeton part dans l'en-tête, jamais dans l'URL ni dans une erreur. */
async function lire<T>(url: string): Promise<Page<T>> {
  const res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}` } })
  if (!res.ok) throw new Error(`instagram_${res.status}`)
  return await res.json()
}

async function commentaires(media: Media): Promise<Commentaire[]> {
  const tous: Commentaire[] = []
  let url: string | undefined =
    `${API}/${media.id}/comments?fields=id,text,username,timestamp,parent_id&limit=50`
  for (let p = 0; url && p < MAX_PAGES; p++) {
    const page: Page<Commentaire> = await lire<Commentaire>(url)
    tous.push(...(page.data ?? []))
    url = page.paging?.next
  }
  return tous.filter(c => !c.parent_id)
}

async function ranger(lignes: unknown[]) {
  // ignore-duplicates : un commentaire déjà trié garde sa catégorie.
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/commentaires_instagram?on_conflict=id`,
    {
      method: 'POST',
      headers: {
        apikey: SERVICE_ROLE_KEY,
        Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=ignore-duplicates,return=representation',
      },
      body: JSON.stringify(lignes),
    },
  )
  if (!res.ok) throw new Error(`base_${res.status}`)
  return ((await res.json()) as unknown[]).length
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405 })
  if (!SECRET || req.headers.get('x-commentaires-secret') !== SECRET) {
    return new Response('Unauthorized', { status: 401 })
  }
  if (!TOKEN) return json({ error: 'instagram_not_configured' }, 500)

  try {
    const medias = (await lire<Media>(`${API}/me/media?fields=id,permalink&limit=${NB_MEDIAS}`)).data ?? []
    const lignes: unknown[] = []
    const erreurs: string[] = []
    for (const media of medias) {
      try {
        for (const c of await commentaires(media)) {
          const texte = c.text ?? ''
          const emoji = sansMot(texte)
          lignes.push({
            id: c.id,
            media_id: media.id,
            media_lien: media.permalink ?? null,
            auteur: c.username ?? null,
            texte,
            publie_le: c.timestamp ?? null,
            categorie: emoji ? 'emoji' : null,
            trie_le: emoji ? new Date().toISOString() : null,
          })
        }
      } catch (e) {
        // Une publication illisible ne bloque pas les autres, mais se voit.
        erreurs.push(`${media.id}: ${(e as Error).message}`)
      }
    }
    const nouveaux = lignes.length ? await ranger(lignes) : 0
    if (erreurs.length) console.error('Publications non lues', erreurs)
    return json({ publications: medias.length, lus: lignes.length, nouveaux, erreurs },
      erreurs.length ? 502 : 200)
  } catch (e) {
    console.error('Relevé impossible', (e as Error).message)
    return json({ error: (e as Error).message }, 502)
  }
})
