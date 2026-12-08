import { useEffect, useState } from 'react'
import { SiteHeader, SiteFooter } from './Chrome'
import { submitCommande, trackEvent } from './lib/supabase'
import { useMesurePage } from './lib/mesure'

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

/* Reconnaissance de la zone de livraison.
   ⚠️ Elle AVERTIT, elle ne BLOQUE PAS. Un test de chaîne naïf sur un nom de
   ville refuserait de vrais clients de l'agglomération pour une faute de
   frappe ou une commune qu'on n'a pas listée. On préfère une commande de
   trop, qu'on filtre au contact, à un client perdu en silence. */
const ZONE = /(^|\D)69\d{3}|lyon|villeurbanne|bron|venissieux|vénissieux|caluire|oullins|vaulx|decines|décines|meyzieu|saint-?fons|tassin|ecully|écully|rillieux|genas|chassieu/i

/* 'paiement' est ce qui suit l'envoi du formulaire : UN SEUL GESTE, régler.
   (C'était 'relance' le 22/10, avec deux gestes dont le premier faisait
   sortir du site avant d'avoir payé — inversion du 23/10.) */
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

type Etat = 'idle' | 'loading' | 'paiement' | 'invalid' | 'network'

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
  const [packs, setPacks] = useState(1)
  const [ville, setVille] = useState('')
  const [quand, setQuand] = useState('')
  const [nom, setNom] = useState('')
  const [contact, setContact] = useState('')
  const [canal, setCanal] = useState<string>('WhatsApp')
  const [message, setMessage] = useState('')
  const [etat, setEtat] = useState<Etat>('idle')
  // Référence de la commande écrite, passée à Stripe pour rapprocher le
  // paiement de la ligne. Nulle si l'insert n'a pas abouti.
  const [ref, setRef] = useState<string | null>(null)

    // ⚠️ Plus de `document.title` ici depuis le 2026-10-27 : le titre est
    // désormais posé dans le HTML SERVI (`scripts/pages.mjs`), qui est le
    // seul que lisent les robots de prévisualisation. L'écraser en JS
    // remettait l'ancien titre, plus court, dans l'onglet et dans Google.
  /* 2026-12-08 : le défilement et la sortie sont mesurés ici aussi, via le
     crochet commun `useMesurePage` (`src/lib/mesure.ts`), qui émet aussi
     l'événement de vue. Cette page n'émettait qu'UNE ligne — un visiteur
     qui la lisait entière laissait la même trace que celui qui la fermait
     aussitôt. Les commentaires datés de l'ancien effet sont conservés
     au-dessus : ils expliquent pourquoi la mesure existe, et pourquoi le
     titre ne se pose plus en JavaScript. */
  useMesurePage('commander_view')

  // Hors zone seulement si la ville est renseignée ET ne matche pas : un
  // champ vide n'est pas un refus.
  const horsZone = ville.trim().length > 2 && !ZONE.test(ville)
  const total = packs * PRIX_PACK
  /* null si aucun lien n'existe pour cette quantité : le bouton disparaît
     plutôt que d'ouvrir un paiement au mauvais montant. */
  const lienPaiement = (MODE_TEST ? LIENS_TEST : LIENS)[packs] ?? null

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!contact.trim() || !ville.trim()) {
      setEtat('invalid')
      return
    }
    setEtat('loading')
    const { error, id } = await submitCommande({
      packs, ville, horsZone, quand, nom, contact, canal, message,
    })
    if (error) {
      setEtat('network')
      return
    }
    setRef(id)
    trackEvent(horsZone ? 'commande_hors_zone' : 'commande')
    // Le récapitulatif ET le message sont déposés maintenant : après le
    // détour par Stripe, la page de retour est un chargement neuf.
    ecrireMemo({ packs, total, canal, prenom: nom.trim(), message: messagePret })
    setEtat('paiement')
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

  /* ══ APRÈS LE FORMULAIRE : UN SEUL GESTE, RÉGLER ══

     Hors zone, il n'y a rien à payer : l'écran reste une fin de parcours.

     En zone, cet écran ne porte plus QU'UN bouton. Le 22/10 il en portait
     deux, « prévenir » puis « payer » — et le premier ouvrait WhatsApp ou
     Instagram, donc faisait sortir du site quelqu'un qui n'avait pas encore
     payé. Basekou l'a vu en testant : « on quitte l'appli, on oublie de
     revenir pour payer ». ⛔ Ne pas y remettre un lien qui quitte le site.

     📌 Pas de redirection automatique vers Stripe : on n'envoie personne
     sur une page de paiement sans qu'il ait appuyé. */
  if (etat === 'paiement') {
    return (
      <>
        <SiteHeader />
        <main className="v-page" id="top">
          <section className="v-section v-page-head">
            <div className="container container--wide">
              {MODE_TEST && <BandeauTest />}
              <p className="v-eyebrow">Commander</p>
              <h1 className="v-title v-title--huge">
                {horsZone ? 'On te prévient.' : 'Plus qu’à régler.'}
              </h1>
              <p className="v-text v-text--lead">
                {horsZone
                  ? 'On ne livre pas encore chez toi, mais ta demande est enregistrée. Dès qu’on ouvre ta ville, tu es prévenu — par le canal que tu as choisi.'
                  : `Ta commande est enregistrée : ${packs * BOUTEILLES_PAR_PACK} bouteilles pour ${total} €. On la prépare ce soir dès que c’est réglé.`}
              </p>

              {!horsZone && lienPaiement && (
                <>
                  <p className="v-page-actions">
                    <a
                      className="btn-primary"
                      href={ref ? `${lienPaiement}?client_reference_id=${encodeURIComponent(ref)}` : lienPaiement}
                      onClick={() => trackEvent('commande_paiement_stripe')}
                    >
                      Payer {total} €
                    </a>
                  </p>
                  <p className="v-note">
                    {packs} pack{packs > 1 ? 's' : ''} de {BOUTEILLES_PAR_PACK} bouteilles,
                    livrées demain. Paiement par carte, sécurisé par Stripe.
                  </p>
                </>
              )}

              {/* Aucun lien pour cette quantité : on ne laisse pas la page
                  muette — le contact reste la sortie. */}
              {!horsZone && !lienPaiement && (
                <p className="v-note">
                  On te recontacte sur {canal} pour le règlement et l’heure de
                  livraison.
                </p>
              )}
            </div>
          </section>
        </main>
        <SiteFooter />
      </>
    )
  }

  return (
    <>
      <SiteHeader />

      <main className="v-page" id="top">
        {/* ══ LE HAUT DE PAGE — l'image, le prix, et c'est tout ══

            Première version (16/10) : un titre, un paragraphe et une plaque
            de specs. Basekou, le même jour : « la voix est ennuyeuse, il
            manque une image, il manque comment le prix est mis en avant,
            c'est pas joli comme ça ». Il avait raison — c'était une page de
            formulaire, pas une page de vente.

            Donc : la bouteille à droite, le PRIX en chiffre de titre à
            gauche, et trois faits courts. Le prix ne se range plus dans une
            ligne de tableau au même rang que la contenance : c'est
            l'argument, il a la taille d'un argument. */}
        <section className="v-section v-page-head" aria-labelledby="cmd-title">
          <div className="container container--wide">
            <div className="v-split">
              <div className="v-split-main">
                {MODE_TEST && <BandeauTest />}
                <p className="v-eyebrow">Commander</p>
                <h1 id="cmd-title" className="v-title v-title--huge">
                  Fraîches, chez toi demain.
                </h1>

                <p className="v-prix">
                  <strong>{PRIX_PACK} €</strong>
                  <span>le pack de {BOUTEILLES_PAR_PACK} bouteilles</span>
                </p>

                <p className="v-text v-text--lead">
                  On prépare ta commande le soir même, tu es livré le
                  lendemain. À Lyon et dans l’agglomération, pour l’instant.
                </p>

                <ul className="v-cmd-faits">
                  <li>Préparée le soir même</li>
                  <li>Livrée le lendemain</li>
                  <li>De l’eau et du miel, rien d’autre</li>
                </ul>

                {/* ⚠️ 2026-11-24 — LE FORMULAIRE ÉTAIT À ~2,5 ÉCRANS DE LÀ,
                    derrière deux visuels. Sur mobile, c'est long pour
                    quelqu'un qui a déjà décidé d'acheter.

                    ⛔ ON NE REMONTE PAS LE FORMULAIRE, et c'est délibéré :
                    la bande qui le précède a été ajoutée le 16/10 SUR LE
                    RETOUR DE BASEKOU (« la page est ennuyeuse »), précisément
                    parce que la page passait « d'un prix à un formulaire sans
                    rien donner envie entre les deux ». Remonter le formulaire
                    défairait sa décision.
                    ⇒ On ajoute un RACCOURCI : qui est décidé descend d'un
                    clic, qui hésite garde la bande. */}
                <p className="v-page-actions">
                  <a
                    className="btn-primary"
                    href="#form-title"
                    onClick={() => trackEvent('commander_raccourci_formulaire')}
                  >
                    Commander — {PRIX_PACK} €
                  </a>
                </p>
              </div>

              <div className="v-split-side">
                <figure className="v-figure">
                  <img
                    src="/visuals/produit.jpg"
                    alt="Une bouteille d’eau miellée lédjé, fraîche, posée au soleil."
                    width={1100}
                    height={1375}
                    fetchPriority="high"
                    decoding="async"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ══ LA BANDE — ce qu'on achète, entre le prix et le formulaire ══

            Ajoutée le 2026-10-16 au second retour de Basekou : « la page est
            ennuyeuse ». Elle l'était, et le diagnostic est structurel plutôt
            que rédactionnel : la page n'avait que DEUX blocs, posés sur deux
            beiges presque identiques, et elle passait d'un prix à un
            formulaire sans rien donner envie entre les deux.

            La force de ce site est l'ALTERNANCE — des bandes pleine largeur,
            sombres, entre les sections claires. Cette page n'en avait aucune.
            Celle-ci reprend le composant de l'accueil tel quel : même image,
            même traitement. On ne réinvente pas un motif qui marche. ══ */}
        <section className="v-band" aria-labelledby="gout-title">
          <div className="v-band-media">
            <img
              src="/visuals/degustation.jpg"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="v-band-content container container--wide">
            <p className="v-eyebrow">Ce que tu commandes</p>
            <h2 id="gout-title" className="v-title v-title--huge">
              Glacée, à la sortie du frigo.
            </h2>
            <p className="v-text v-text--lead">
              De l’eau de source et du miel français. C’est tout. Ça se boit
              glacé.
            </p>
          </div>
        </section>

        <section className="v-section v-section--soft" aria-labelledby="form-title">
          <div className="container container--wide">
            <h2 id="form-title" className="v-title v-title--xl">Ta commande</h2>

            <form className="v-demande" onSubmit={onSubmit} noValidate>
              <fieldset className="v-field">
                <legend>Combien de packs</legend>
                <div className="v-packs">
                  {/* ⛔ 2026-11-24 — LE CHOIX S'ARRÊTAIT À 4, ET PERSONNE NE
                      L'AVAIT VU. Le journal écrit deux fois « 1 à 6 packs »
                      et trois fois « six liens », SIX liens de paiement
                      existent chez Stripe (réels ET test) — mais la page
                      n'en proposait que quatre. ⇒ Un client qui voulait 5 ou
                      6 packs, donc LE PLUS GROS PANIER, ne pouvait pas, et
                      deux liens payés dormaient.
                      ⚠️ RÈGLE : une quantité n'apparaît ici que si son lien
                      existe dans LIENS **et** LIENS_TEST. Vérifié pour 5 et 6
                      avant d'ouvrir. */}
                  {[1, 2, 3, 4, 5, 6].map(n => (
                    <button
                      key={n}
                      type="button"
                      className={n === packs ? 'v-pack is-on' : 'v-pack'}
                      onClick={() => setPacks(n)}
                      aria-pressed={n === packs}
                    >
                      {n}
                      <span>{n * BOUTEILLES_PAR_PACK} bt</span>
                    </button>
                  ))}
                </div>
                <p className="v-total">
                  {packs * BOUTEILLES_PAR_PACK} bouteilles — <strong>{total} €</strong>
                </p>
              </fieldset>

              <label className="v-field">
                <span>Tu es où <em>*</em></span>
                <input
                  type="text"
                  value={ville}
                  onChange={e => { setVille(e.target.value); if (etat !== 'idle') setEtat('idle') }}
                  placeholder="Ta ville ou ton code postal"
                  autoComplete="address-level2"
                />
              </label>

              {horsZone && (
                <p className="v-horszone" role="status">
                  On ne livre pas encore là-bas — pour l’instant c’est Lyon et
                  l’agglomération. Laisse-nous quand même tes coordonnées :
                  <strong> on te prévient dès qu’on ouvre ta ville.</strong>
                </p>
              )}

              <div className="v-demande-row">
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
                  <span>Pour quand</span>
                  <input
                    type="text"
                    value={quand}
                    onChange={e => setQuand(e.target.value)}
                    placeholder="« demain », « samedi »…"
                  />
                </label>
              </div>

              <fieldset className="v-field">
                <legend>On te répond où <em>*</em></legend>
                <div className="v-canaux">
                  {CANAUX.map(c => (
                    <button
                      key={c}
                      type="button"
                      className={c === canal ? 'v-canal is-on' : 'v-canal'}
                      onClick={() => setCanal(c)}
                      aria-pressed={c === canal}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={contact}
                  onChange={e => { setContact(e.target.value); if (etat !== 'idle') setEtat('idle') }}
                  aria-invalid={etat === 'invalid' && !contact.trim()}
                  placeholder={canal === 'Email' ? 'ton@email.com' : 'Ton numéro ou ton pseudo'}
                />
              </fieldset>

              <label className="v-field">
                <span>Autre chose à dire</span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Facultatif"
                />
              </label>

              {etat === 'invalid' && (
                <p className="v-error" role="alert">
                  Il nous faut ta ville et un moyen de te répondre.
                </p>
              )}
              {etat === 'network' && (
                <p className="v-error" role="alert">
                  L’envoi a échoué. Réessaie, ou écris-nous à{' '}
                  <a href="mailto:basekou@ledje.fr">basekou@ledje.fr</a>.
                </p>
              )}

              <button type="submit" className="btn-primary" disabled={etat === 'loading'}>
                {etat === 'loading' ? 'Un instant…' : `Commander — ${total} €`}
              </button>
              <p className="v-note">
                Paiement par carte juste après, sécurisé par Stripe.
              </p>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
