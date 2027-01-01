import { useEffect, useRef, useState } from 'react'
import { SiteHeader, SiteFooter } from './Chrome'
import { submitCommande, trackEvent } from './lib/supabase'
import { useMesurePage } from './lib/mesure'
import { lieu, statutZone, type StatutZone } from './lib/zone'
import Quantite from './Quantite'

/* ════════════════════════════════════════════════════════════════
   lédjé — « Commander »

   Créée le 2026-10-16. C'est la première réponse à une question posée au
   journal le 14/10 comme la fuite la plus coûteuse du dossier :

     « Il n'existe aucun chemin d'achat, nulle part. 15 à 20 % des visiteurs
       ont demandé où retrouver la boisson, et la réponse n'existait pas.
       117 bouteilles sorties, et un client qui a aimé ne peut pas en
       racheter. »

   RÈGLES DE VENTE, dictées par Basekou le 16/10 :
   — par PACK DE 6, jamais à l'unité ;
   — 10 € le pack, et AUCUN DÉGRESSIF (tranché le même jour, après avoir
     été évoqué : le prix est le même quel que soit le nombre de packs) ;
   — livraison à LYON seulement, le LENDEMAIN ; produite le soir même ;
   — hors Lyon : on le dit, et on propose de prévenir quand ça s'ouvre.

   ⚠️⚠️ CE QUE LE PRIX EST, ET SURTOUT CE QU'ON N'ÉCRIT PAS À L'ÉCRAN.
   Lecture de Basekou, le 19/10 : « je le vois comme 5 bouteilles vendues
   à 10 € et une offerte ». Soit 2 € la bouteille PAYÉE — le tarif B2C
   événementiel, et le gros volume du barème mosquée. Le pack ne crée donc
   aucun étage de prix nouveau : il reprend un prix pratiqué et y ajoute
   une concession EN BOUTEILLE, comme on le fait déjà en B2B.

   ⛔⛔ ET C'EST UNE LECTURE INTERNE, PAS UN ARGUMENT DE VENTE. Basekou,
   le 19/10 : « je ne suis pas en train de dire que sur le site il faut
   mettre 5 achetées une offerte ». ⇒ LA PAGE ANNONCE « 10 € — le pack de
   6 bouteilles », ET RIEN D'AUTRE. Pas de « 5 + 1 », pas de « une
   offerte », pas de prix à la bouteille : un pack c'est 6 dans les
   habitudes des gens (« comme les canettes »), et c'est ce qu'on vend.
   Le détail du calcul vit en fiche (`02_produit/prix.md`), pas à l'écran.

   ⚠️ Ne pas « corriger » ce prix sans Basekou.

   ✅ LE PAIEMENT EST EN LIGNE DEPUIS LE 21/10 (Basekou, « option 1 »).
   Produit et prix créés sur le compte Stripe Lédjé, en MODE RÉEL — c'est le
   seul compte, il n'y a pas de sandbox.

   ══ LE PARCOURS, REFAIT LE 22/10 SUR TROIS DÉFAUTS VUS PAR BASEKOU ══

   ① « LA PAGE "C'EST NOTÉ" N'A RIEN À FAIRE À CE MOMENT-LÀ ». Elle
   s'affichait dès l'envoi du formulaire, AVANT le paiement — or c'est une
   page d'APRÈS paiement. ✅ Elle est sortie d'ici : elle vit dans
   `CommandeConfirmee.tsx`, sur `/commande-confirmee`, et c'est Stripe qui y
   envoie (`after_completion: redirect`). Ce qui reste ici, c'est l'étape
   intermédiaire : prévenir, puis payer.

   ② « LA QUANTITÉ CHOISIE N'EST PAS CELLE DU LIEN DE PAIEMENT ». Exact, et
   la cause est une limite de Stripe : AUCUN paramètre d'URL ne porte la
   quantité d'un Payment Link. ✅ Parade : UN LIEN PAR QUANTITÉ, de 1 à 6
   packs (`LIENS` ci-dessous), donc le bon montant d'emblée et plus rien à
   ressaisir. ⚠️ Le sélecteur du formulaire s'arrête à 4 packs : les six
   liens couvrent donc tout, et 5-6 sont d'avance.
   ⛔ Ajouter un choix au-delà de 6 sans créer le lien correspondant ferait
   disparaître le bouton de paiement (`lienPaiement` retombe sur null) : la
   commande partirait sans moyen de payer.

   ③ « LE FORMULAIRE DOIT PRÉVENIR BASEKOU PAR LE CANAL CHOISI ».
   ⚠️⚠️ ORDRE INVERSÉ LE 23/10, APRÈS SON TEST SUR ORDINATEUR — et le motif
   est le bon : « il faut faire payer AVANT de faire envoyer le message,
   parce que sinon on quitte l'appli, on oublie de revenir pour payer ».
   ⇒ Le geste « prévenir » ouvrait WhatsApp ou Instagram, donc faisait
   SORTIR DU SITE un client qui n'avait pas encore payé. Revenir régler
   après avoir changé d'application demande un effort que personne ne fait.
   ✅ Donc ici, après le formulaire, IL N'Y A PLUS QU'UN SEUL GESTE : payer.
   Le message au canal choisi a déménagé sur `/commande-confirmee`, où il ne
   coûte plus rien : le paiement est déjà fait.
   ⛔ NE PAS y remettre un bouton qui quitte le site — c'est le défaut qu'on
   vient de corriger.
   📌 Le contenu du message est préparé ICI quand même, et déposé avec le
   récapitulatif : après le détour par Stripe, la page de retour est un
   chargement neuf, elle n'a plus les champs du formulaire sous la main.
   ⚠️ Le mail automatique vers Basekou après paiement ne peut vivre ni ici ni
   là-bas : un client qui ferme l'onglet n'envoie rien. Il est côté serveur
   — `supabase/functions/commande-payee`.

   ══ LE PARCOURS EN DEUX ÉTAPES — 2026-12-30 ══

   145 visites externes entre le 24/11 et le 20/12, aucun client. Basekou a
   validé la revue du 30/12 (« fais-les tous ») :
   ① LA VILLE D'ABORD, avec une réponse immédiate, puis les packs, puis le
      bouton — le tout sans défiler sur un téléphone ;
   ② le contact ENSUITE, et son bouton ouvre directement le paiement.
      L'écran « Plus qu'à régler » disparaît : il demandait un appui de plus
      pour la même intention. On n'envoie toujours personne chez Stripe sans
      appui : le bouton dit « Payer ».
   ③ « demain » n'est dit qu'UNE fois, dans le titre. Il l'était trois fois.
   ④ la bande photo passe SOUS le formulaire (elle était au-dessus depuis le
      16/10, sur sa demande ; il a tranché l'inverse le 30/12).
   ⑤ hors de Lyon, un écran à part prend le numéro. Il écrit dans la même
      table `commandes`, avec `hors_zone` — rien à changer en base.

   ⚠️ Et un point que Basekou a tranché en connaissance de cause : le
   réglementaire de la vente artisanale est `en_cours`, pas clos
   (`04_operations/demarches-admin.md`). Signalé, pas corrigé.
   ════════════════════════════════════════════════════════════════ */

const PRIX_PACK = 10
const BOUTEILLES_PAR_PACK = 6

/* Un Payment Link PAR QUANTITÉ — compte Lédjé, mode réel, créés le
   2026-10-22 sur `price_1UT53HBmuJiv7YKNEEwfFuYq` (10 € le pack).
   Tous redirigent vers /commande-confirmee après paiement RÉUSSI — Stripe
   ne redirige pas autrement, c'est ce qui fait de cette page une preuve.
   ⚠️ La redirection est écrite en dur sur ledje.fr côté Stripe : depuis un
   aperçu de PR, le paiement ramène donc en PRODUCTION, pas sur l'aperçu.
   ✅ Vider cet objet referme le paiement direct : le bouton disparaît et la
   commande repart par le seul canal de contact. */
/* ══ LE MODE TEST — ouvert le 2026-10-27 ══

   Basekou : « j'ai pas envie de faire un vrai paiement, sachant que Stripe
   prennent des frais ». Le mode test de Stripe répond à ça : cartes fictives,
   aucun argent, aucun frais.

   ⚠️ MODE RÉEL ET MODE TEST SONT DEUX MONDES SÉPARÉS chez Stripe — produits,
   prix, liens ET SECRETS DE WEBHOOK y sont distincts. Les liens ci-dessous
   ne peuvent donc PAS encaisser : ils n'existent que dans le monde de test.

   ⛔ ON N'Y ARRIVE QUE PAR `?test=1`, et jamais autrement : aucun lien du
   site n'y mène, et un visiteur ordinaire ne peut pas tomber dessus. Un
   bandeau bien visible le dit quand même — une page qui ressemble à une
   vraie page de commande sans encaisser doit l'annoncer. */
const LIENS_TEST: Record<number, string> = {
  1: 'https://buy.stripe.com/test_3cIcN4gH19JhcIVb28gQE01',
  2: 'https://buy.stripe.com/test_6oU7sKduP7B9cIV4DKgQE02',
  3: 'https://buy.stripe.com/test_bJe6oG2Qb3kTfV7c6cgQE03',
  4: 'https://buy.stripe.com/test_9B66oG0I3dZx10ddaggQE04',
  5: 'https://buy.stripe.com/test_14AcN4fCXbRp6kxb28gQE05',
  6: 'https://buy.stripe.com/test_5kQdR8fCXbRp7oBfiogQE06',
}

/* Lu une fois au chargement : la page ne change pas de mode en cours de
   route, et le flag ne survit pas à une navigation — c'est voulu. */
const MODE_TEST =
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('test') === '1'

const LIENS: Record<number, string> = {
  1: 'https://buy.stripe.com/5kQdR8fCXbRp7oBfiogQE06',
  2: 'https://buy.stripe.com/8x27sK9ez7B9fV75HOgQE07',
  3: 'https://buy.stripe.com/fZu14m2Qb5t17oBgmsgQE08',
  4: 'https://buy.stripe.com/bJecN40I3aNlbER3zGgQE09',
  5: 'https://buy.stripe.com/14AeVc8av8Fd24h7PWgQE0a',
  6: 'https://buy.stripe.com/dRmfZg62n6x58sF5HOgQE0b',
}

/* Les adresses des canaux et leur logique vivent dans `lib/canaux.ts` depuis
   le 23/10 : la page de confirmation en a besoin des mêmes. */

const CANAUX = ['WhatsApp', 'Instagram', 'Email', 'Téléphone'] as const

/* Le bandeau du mode test. Il dit les trois choses qu'il faut : qu'aucun
   argent ne circule, avec quelle carte payer, et comment en sortir. */
function BandeauTest() {
  return (
    <p className="v-bandeau-test" role="status">
      <strong>Mode test</strong> — aucun paiement réel, aucun frais. Carte :{' '}
      <code>4242 4242 4242 4242</code>, n’importe quelle date future, n’importe
      quel CVC. <a href="/commander">Revenir au vrai formulaire</a>
    </p>
  )
}

type Etat = 'idle' | 'loading' | 'invalid' | 'network'

/* choix → contact → Stripe, ou choix → ailleurs → prevenu. */
type Etape = 'choix' | 'contact' | 'ailleurs' | 'prevenu'

/* Un départ vers Stripe ne doit pas attendre la mesure plus d'une seconde. */
const attendre = (p: Promise<unknown>) =>
  Promise.race([p.catch(() => {}), new Promise(r => setTimeout(r, 1000))])

/* Le récapitulatif déposé avant de partir vers Stripe, relu par
   /commande-confirmee au retour. localStorage et pas un état React : le
   retour de paiement est un CHARGEMENT NEUF de la page, tout état mémoire
   est perdu entre les deux.
   ⚠️ Lecture et écriture sous try/catch : en navigation privée l'accès peut
   lever, et la page doit s'afficher quand même. */
export const CLE_COMMANDE = 'ledje_commande'

export type CommandeMemo = {
  packs: number
  total: number
  canal: string
  prenom: string
  /* Le message au canal, écrit ici et relu là-bas : après le détour par
     Stripe, la page de retour n'a plus les champs du formulaire. */
  message: string
}

export function lireMemo(): CommandeMemo | null {
  try {
    const brut = localStorage.getItem(CLE_COMMANDE)
    return brut ? (JSON.parse(brut) as CommandeMemo) : null
  } catch {
    return null
  }
}

function ecrireMemo(m: CommandeMemo) {
  try {
    localStorage.setItem(CLE_COMMANDE, JSON.stringify(m))
  } catch {
    /* Pas de mémoire disponible : la page de confirmation sera générique. */
  }
}

export default function Commander() {
  const [etape, setEtape] = useState<Etape>('choix')
  const [packs, setPacks] = useState(1)
  const [ville, setVille] = useState('')
  const [zone, setZone] = useState<StatutZone>('vide')
  const [nom, setNom] = useState('')
  const [contact, setContact] = useState('')
  const [canal, setCanal] = useState<string>('WhatsApp')
  const [message, setMessage] = useState('')
  const [etat, setEtat] = useState<Etat>('idle')

  const titre = useRef<HTMLHeadingElement>(null)
  const champVille = useRef<HTMLInputElement>(null)
  const zonesVues = useRef(new Set<StatutZone>())

  // ⚠️ Pas de `document.title` ici (2026-10-27) : le titre est posé dans le
  // HTML SERVI par `scripts/pages.mjs`, le seul que lisent les robots.
  useMesurePage('commander_view')

  /* 2027-01-01 : la page arrive avec son texte et son champ. Sur un réseau lent,
     quelqu'un peut écrire sa ville avant que React soit prêt : on la reprend. */
  useEffect(() => {
    const dejaEcrit = champVille.current?.value
    if (dejaEcrit) setVille(dejaEcrit)
  }, [])

  /* « On livre ici » s'affiche dès que la ville est reconnue. « Pas encore »
     attend une pause : sinon on dirait non à quelqu'un qui tape « Ville… ». */
  useEffect(() => {
    const s = statutZone(ville)
    if (s === 'ici' || s === 'vide') { setZone(s); return }
    const t = setTimeout(() => setZone(s), 700)
    return () => clearTimeout(t)
  }, [ville])

  /* Lyon ou ailleurs : la question à laquelle aucun chiffre ne répondait.
     On compte le statut, jamais le nom de la ville. */
  useEffect(() => {
    if ((zone !== 'ici' && zone !== 'ailleurs') || zonesVues.current.has(zone)) return
    zonesVues.current.add(zone)
    trackEvent(zone === 'ici' ? 'commander_ville_lyon' : 'commander_ville_ailleurs')
  }, [zone])

  /* Retour arrière depuis Stripe : le navigateur peut rendre la page telle
     qu'on l'a quittée, bouton bloqué sur « Un instant… ». */
  useEffect(() => {
    const retour = (e: PageTransitionEvent) => { if (e.persisted) setEtat('idle') }
    window.addEventListener('pageshow', retour)
    return () => window.removeEventListener('pageshow', retour)
  }, [])

  const total = packs * PRIX_PACK
  /* null si aucun lien n'existe pour cette quantité : on ne part jamais
     vers un paiement au mauvais montant. */
  const lienPaiement = (MODE_TEST ? LIENS_TEST : LIENS)[packs] ?? null
  const ou = lieu(ville)

  function aller(e: Etape) {
    setEtape(e)
    setEtat('idle')
    window.scrollTo({ top: 0, behavior: 'instant' })
    // Le titre change : un lecteur d'écran doit l'entendre.
    requestAnimationFrame(() => titre.current?.focus({ preventScroll: true }))
  }

  function onChoix(e: React.FormEvent) {
    e.preventDefault()
    const s = statutZone(ville)
    setZone(s)
    if (s === 'ici') {
      trackEvent('commander_etape_contact')
      aller('contact')
    } else if (s === 'ailleurs') {
      setCanal('WhatsApp')
      aller('ailleurs')
    } else {
      setEtat('invalid')
      champVille.current?.focus()
    }
  }

  /* Le message que le client envoie à Basekou. Court exprès : il doit tenir
     dans une notification, et tout le détail est déjà en base. */
  const messagePret = [
    `Bonjour, je viens de commander ${packs} pack${packs > 1 ? 's' : ''}`,
    ` (${packs * BOUTEILLES_PAR_PACK} bouteilles) sur ledje.fr`,
    ville.trim() ? ` pour ${ville.trim()}` : '',
    nom.trim() ? `. Je m'appelle ${nom.trim()}` : '',
    '.',
  ].join('')

  async function envoyer(horsZone: boolean) {
    if (!contact.trim()) {
      setEtat('invalid')
      return null
    }
    setEtat('loading')
    const { error, id } = await submitCommande({
      packs, ville, horsZone, quand: '', nom, contact, canal, message,
    })
    if (error || !id) {
      setEtat('network')
      return null
    }
    return id
  }

  async function onPayer(e: React.FormEvent) {
    e.preventDefault()
    if (!lienPaiement) return
    const id = await envoyer(false)
    if (!id) return
    // Déposés maintenant : après le détour par Stripe, la page de retour est
    // un chargement neuf.
    ecrireMemo({ packs, total, canal, prenom: nom.trim(), message: messagePret })
    await attendre(Promise.all([trackEvent('commande'), trackEvent('commande_paiement_stripe')]))
    window.location.href = `${lienPaiement}?client_reference_id=${encodeURIComponent(id)}`
  }

  async function onPrevenir(e: React.FormEvent) {
    e.preventDefault()
    if (!(await envoyer(true))) return
    trackEvent('commande_hors_zone')
    aller('prevenu')
  }

  const erreurReseau = etat === 'network' && (
    <p className="v-error" role="alert">
      L’envoi a échoué. Réessaie, ou écris-nous à{' '}
      <a href="mailto:basekou@ledje.fr">basekou@ledje.fr</a>.
    </p>
  )

  const loin = etape === 'ailleurs' || etape === 'prevenu'

  return (
    <>
      <SiteHeader minimal />

      <main className="v-page" id="top">
        <section className="v-cmd" aria-labelledby="cmd-title">
          <div className={loin ? 'v-cmd-media v-cmd-media--mains' : 'v-cmd-media'}>
            {loin ? (
              <img
                src="/visuals/partage.jpg"
                alt="Quelqu’un ouvre une bouteille d’eau miellée lédjé."
                width={1100}
                height={1375}
                decoding="async"
              />
            ) : (
              <img
                src="/visuals/table.jpg"
                alt="Trois bouteilles d’eau miellée lédjé, sur une table en pierre claire."
                width={1500}
                height={1000}
                {...{ fetchpriority: 'high' }}
                decoding="async"
              />
            )}
          </div>

          <div className="v-cmd-corps">
            {MODE_TEST && <BandeauTest />}

            {etape === 'choix' && (
              <form onSubmit={onChoix} noValidate>
                <h1 id="cmd-title" ref={titre} tabIndex={-1} className="v-title v-title--xl">
                  Fraîches, chez toi demain.
                </h1>

                <div className="v-field">
                  <label htmlFor="cmd-ville">Tu es où ?</label>
                  <div className="v-ville">
                    <input
                      id="cmd-ville"
                      ref={champVille}
                      type="text"
                      value={ville}
                      onChange={e => { setVille(e.target.value); setEtat('idle') }}
                      placeholder="Ta ville ou ton code postal"
                      autoComplete="address-level2"
                      enterKeyHint="done"
                      aria-invalid={etat === 'invalid'}
                      aria-describedby="cmd-zone"
                    />
                    <p id="cmd-zone" className="v-ville-statut" role="status">
                      {zone === 'ici' && '✓ On livre ici'}
                      {zone === 'ailleurs' && 'Pas encore'}
                      {zone === 'code' && 'Ton code postal ?'}
                    </p>
                  </div>
                  {etat === 'invalid' && (
                    <p className="v-error" role="alert">
                      {zone === 'code'
                        ? 'Plusieurs villes portent ce nom : mets ton code postal.'
                        : 'Dis-nous d’abord où tu es.'}
                    </p>
                  )}
                </div>

                {/* ⚠️ RÈGLE (2026-11-24) : une quantité n'est proposée que si
                    son lien existe dans LIENS **et** LIENS_TEST. */}
                <Quantite
                  legende="Combien de packs ?"
                  valeur={packs}
                  min={1}
                  max={6}
                  titre={`${packs} pack${packs > 1 ? 's' : ''}`}
                  detail={`${packs * BOUTEILLES_PAR_PACK} bouteilles de 33 cl`}
                  onChange={setPacks}
                />

                <button type="submit" className="btn-primary">
                  {zone === 'ailleurs' ? 'Être prévenu' : `Commander — ${total} €`}
                </button>
                <p className="v-note">Paiement par carte, sécurisé par Stripe</p>
              </form>
            )}

            {etape === 'contact' && (
              <form onSubmit={onPayer} noValidate>
                <h1 id="cmd-title" ref={titre} tabIndex={-1} className="v-title v-title--xl">
                  On te répond où ?
                </h1>
                <p className="v-cmd-recap">
                  <span>
                    {packs * BOUTEILLES_PAR_PACK} bouteilles, {ou.nom}, <strong>{total} €</strong>
                  </span>
                  <button type="button" className="btn-skip" onClick={() => aller('choix')}>
                    Modifier
                  </button>
                </p>

                <fieldset className="v-field">
                  <legend>On te contacte pour l’adresse et l’heure</legend>
                  <div className="v-canaux">
                    {CANAUX.map(c => (
                      <button
                        key={c}
                        type="button"
                        className={c === canal ? 'v-canal is-on' : 'v-canal'}
                        onClick={() => { setCanal(c); setEtat('idle') }}
                        aria-pressed={c === canal}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  <input
                    type={canal === 'Email' ? 'email' : canal === 'Instagram' ? 'text' : 'tel'}
                    value={contact}
                    onChange={e => { setContact(e.target.value); setEtat('idle') }}
                    autoComplete={canal === 'Email' ? 'email' : canal === 'Instagram' ? 'off' : 'tel'}
                    autoCapitalize="none"
                    aria-label={canal === 'Email' ? 'Ton email' : canal === 'Instagram' ? 'Ton pseudo Instagram' : 'Ton numéro'}
                    aria-invalid={etat === 'invalid'}
                    placeholder={canal === 'Email' ? 'ton@email.com' : canal === 'Instagram' ? 'Ton pseudo' : '06…'}
                  />
                  {etat === 'invalid' && (
                    <p className="v-error" role="alert">Il nous faut un moyen de te répondre.</p>
                  )}
                </fieldset>

                <label className="v-field">
                  <span>Ton nom</span>
                  <input
                    type="text"
                    value={nom}
                    onChange={e => setNom(e.target.value)}
                    autoComplete="name"
                    placeholder="Facultatif"
                  />
                </label>
                <label className="v-field">
                  <span>Autre chose à dire</span>
                  <input
                    type="text"
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Facultatif"
                  />
                </label>

                {erreurReseau}
                <button type="submit" className="btn-primary" disabled={etat === 'loading'}>
                  {etat === 'loading' ? 'Un instant…' : `Payer ${total} €`}
                </button>
                <p className="v-note">Paiement par carte, sécurisé par Stripe</p>
              </form>
            )}

            {etape === 'ailleurs' && (
              <form onSubmit={onPrevenir} noValidate>
                <h1 id="cmd-title" ref={titre} tabIndex={-1} className="v-title v-title--xl">
                  On n’est pas encore {ou.a}.
                </h1>
                <p className="v-text">
                  Pour l’instant, on livre Lyon et son agglomération. Laisse
                  ton numéro : on t’écrit le jour où on arrive.
                </p>
                <label className="v-field">
                  <span>Ton numéro WhatsApp</span>
                  <input
                    type="tel"
                    value={contact}
                    onChange={e => { setContact(e.target.value); setEtat('idle') }}
                    autoComplete="tel"
                    aria-invalid={etat === 'invalid'}
                    placeholder="06…"
                  />
                </label>
                {etat === 'invalid' && (
                  <p className="v-error" role="alert">Il nous faut ton numéro pour te prévenir.</p>
                )}
                {erreurReseau}
                <button type="submit" className="btn-primary" disabled={etat === 'loading'}>
                  {etat === 'loading'
                    ? 'Un instant…'
                    : ou.nom === 'chez toi' ? 'Préviens-moi' : `Préviens-moi pour ${ou.nom}`}
                </button>
                <button
                  type="button"
                  className="btn-skip v-cmd-second"
                  onClick={() => { setVille(''); aller('choix') }}
                >
                  Je connais quelqu’un à Lyon
                </button>
              </form>
            )}

            {etape === 'prevenu' && (
              <div>
                <h1 id="cmd-title" ref={titre} tabIndex={-1} className="v-title v-title--xl">
                  C’est noté.
                </h1>
                <p className="v-text">On t’écrit le jour où on livre {ou.a}.</p>
              </div>
            )}
          </div>
        </section>

        {/* La bande, née le 16/10 (« la page est ennuyeuse ») : elle reste,
            sous le formulaire. L'image change parce que celle d'avant est
            montée en haut de page. */}
        {etape === 'choix' && (
          <section className="v-band v-band--frigo" aria-labelledby="gout-title">
            <div className="v-band-media">
              <img src="/visuals/frigo.jpg" alt="" loading="lazy" decoding="async" />
            </div>
            <div className="v-band-content container container--wide">
              <p className="v-eyebrow">Ce que tu commandes</p>
              <h2 id="gout-title" className="v-title v-title--huge">
                Glacée, à la sortie du frigo.
              </h2>
              <p className="v-text v-text--lead">
                De l’eau de source et du miel français. C’est tout.
              </p>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </>
  )
}
