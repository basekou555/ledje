import { useEffect, useRef, useState } from 'react'
import { submitEmail, trackEvent } from './lib/supabase'
import { SiteHeader, SiteFooter, HANDLE, INSTAGRAM_URL, TIKTOK_URL } from './Chrome'

/* ════════════════════════════════════════════════════════════════
   lédjé — vitrine
   Refonte du 2026-09-08. Le site n'est plus un tunnel de conversion :
   c'est une vitrine. Le visiteur arrive parce qu'on lui a parlé du projet,
   il vient vérifier que c'est sérieux. Objectif : comprendre en dix secondes.

   Ordre imposé par l'architecture des messages (identite-verbale.md §6) :
   1 le produit → 2 l'expérience → 3 la marque → 4 l'univers.
   Le concret d'abord, l'histoire après.

   Règles appliquées :
   — « eau miellée » est la dénomination de vente, reprise telle quelle ;
   — « lédjé » toujours en minuscules avec accents (sauf ledje.fr, technique) ;
   — aucun registre communautaire en façade (identite-verbale, 2026-07-29) ;
   — aucune allégation santé, même implicite (conformite.md) ;
   — pas d'alvéole, pas de « geste » ni de « rituel » (décisions 2026-09-08).
   ════════════════════════════════════════════════════════════════ */

type FormState = 'idle' | 'loading' | 'success' | 'invalid' | 'duplicate' | 'network'

// ⚠️ Accroche PROVISOIRE. Aucune des trois options n'est tranchée
// (identite-verbale.md §7.2). Celle-ci est celle de l'étiquette V1.8,
// retenue par défaut sur consigne du brief — ce n'est pas une décision.
const ACCROCHE = 'De l’eau et du miel. Rien de plus.'

/* La précommande de cristaux (compteur + lien de paiement Stripe) a été
   retirée de la vitrine le 2026-09-09, remplacée par l'appel à donner son
   avis. Le lien de paiement lui-même n'est pas supprimé côté Stripe : il
   reste valide et repartageable à la main. Pour le remettre dans la page,
   voir l'historique du fichier. */

/* Vidéo d'ouverture — DÉSACTIVÉE par défaut depuis le 2026-09-23. L'ancien
   asset Higgsfield n'a jamais été vérifié (on ne savait pas s'il montrait une
   bouteille inventée) et le hero porte désormais une vraie image validée.
   Pour la remettre : définir VITE_HERO_VIDEO_URL. */
const VIDEO_URL = import.meta.env.VITE_HERO_VIDEO_URL as string | undefined

function isValidEmail(e: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)
}

export default function App() {
  const [email, setEmail] = useState('')
  const [formState, setFormState] = useState<FormState>('idle')

  const pageStart = useRef(Date.now())
  const scroll50 = useRef(false)
  const scroll100 = useRef(false)

  useEffect(() => {
    trackEvent('page_view')
    const onScroll = () => {
      const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      if (!scroll50.current && pct >= 50) { scroll50.current = true; trackEvent('scroll_50') }
      if (!scroll100.current && pct >= 95) { scroll100.current = true; trackEvent('scroll_100') }
    }
    const onUnload = () => trackEvent('page_exit', Math.round((Date.now() - pageStart.current) / 1000))
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('beforeunload', onUnload)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('beforeunload', onUnload)
    }
  }, [])

  // Parallaxe du hero : la vidéo défile moins vite que le texte, ce qui crée
  // de la profondeur. Calculé en rAF et seulement tant que le hero est visible.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    /* Pas de parallaxe sous 900 px : depuis le 2026-09-28 l'image du hero y
       est DANS LE FLUX (et non plus en fond absolu), donc la déplacer
       laisserait un trou sous elle. */
    if (!window.matchMedia('(min-width: 900px)').matches) return
    const media = document.querySelector<HTMLElement>('.v-hero-media')
    const content = document.querySelector<HTMLElement>('.v-hero-content')
    if (!media) return

    let ticking = false
    const apply = () => {
      const y = window.scrollY
      const h = window.innerHeight
      if (y < h) {
        media.style.transform = `translate3d(0, ${y * 0.28}px, 0)`
        if (content) {
          content.style.transform = `translate3d(0, ${y * -0.06}px, 0)`
          content.style.opacity = String(Math.max(0, 1 - (y / h) * 1.35))
        }
      }
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(apply) }
    }
    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Révélation au scroll.
     Chaque élément animé est observé pour lui-même, et non le bloc `.reveal`
     qui le contient : ces blocs font la hauteur d'une section entière, si bien
     que leur seuil d'entrée était franchi — et l'animation jouée — bien avant
     que le texte soit à l'écran. Seul le premier texte semblait donc s'animer.
     On n'arrête pas d'observer : la classe se retire quand l'élément ressort,
     et le mouvement se rejoue à l'envers quand on remonte la page. */
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      [
        '.reveal .v-eyebrow',
        /* On observe le MASQUE, pas la ligne : la ligne est translatée de 105 %
           vers le bas, donc entièrement découpée par l'overflow du masque —
           l'observateur la voyait comme jamais visible et ne la révélait
           jamais. Le masque, lui, est bien à sa place dans la page. */
        '.reveal .v-line',
        '.reveal .v-text',
        '.reveal .v-legal',
        '.reveal .v-success',
        '.reveal .v-spec',
        '.reveal .v-figure',
        '.reveal .v-contact-form > *',
        '.reveal .v-aside',
      ].join(','),
    )
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(el => el.classList.add('is-visible'))
      return
    }
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        e.target.classList.toggle('is-visible', e.isIntersecting)
      }),
      { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    )
    targets.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [formState])

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValidEmail(email)) { setFormState('invalid'); return }
    setFormState('loading')
    const { error } = await submitEmail(email)
    if (error === 'duplicate') { setFormState('duplicate'); return }
    if (error) { setFormState('network'); return }
    trackEvent('email_submit')
    setFormState('success')
  }

  const reduced = typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <>
      <SiteHeader home />

      <main id="top">
        {/* ══ 1 · LE PRODUIT — ce que c'est, tout de suite ══ */}
        <section className="v-hero" aria-labelledby="hero-title">
          <div className="v-hero-media" aria-hidden="true">
            {VIDEO_URL && !reduced ? (
              <video src={VIDEO_URL} autoPlay muted loop playsInline preload="metadata" />
            ) : (
              <img src="/visuals/hero.jpg" alt="" fetchPriority="high" decoding="async" />
            )}
          </div>
          <div className="v-hero-content">
            <p className="v-hero-kicker v-fade v-fade-1">Eau miellée</p>
            <p className="v-hero-brand v-fade v-fade-2">
              <img src="/brand/wordmark-green.svg" alt="lédjé" width={2208} height={1040} fetchPriority="high" />
            </p>
            {/* L'accroche se dévoile ligne par ligne, chaque ligne montant
                de derrière un masque — plus habité qu'un simple fondu. */}
            <h1 id="hero-title" className="v-hero-title">
              <span className="v-line"><span className="v-line-in v-line-1">De l’eau et du miel.</span></span>
              <span className="v-line"><span className="v-line-in v-line-2">Rien de plus.</span></span>
            </h1>
            {/* ⚠️ 2026-12-08 — LA LIGNE QUI NOMME LE LECTEUR.
                Constat du 08/12 : l'accueil décrivait la boisson sur sept
                blocs sur huit et ne disait jamais À QUI il parle ; le seul
                marqueur du persona (le pratiquant,
                docs/01_adn/cibles-et-contenu.md) était la signature du pied
                de page, c'est-à-dire la dernière ligne de la page — donc
                invisible pour qui ne scrolle pas jusqu'au bout, et les
                04–07/12 comptent 16 arrivées DIRECTEMENT sur /commander.

                « nos » fait tout le travail : celui qui est dedans se
                reconnaît, celui qui ne l'est pas ne se sent pas mis dehors.
                Aucune allégation, aucun marqueur religieux explicite
                (conformite.md, combats.md) — c'est la condition pour que
                cette ligne tienne à l'endroit le plus exposé du site.

                📌 Variante choisie par Basekou le 08/12 parmi trois. Elle
                occupe LA PLACE : la signature avait d'abord été remontée
                ici, mais deux lignes en italique sous l'accroche refaisaient
                le problème à l'envers. La signature reste donc au pied de
                page, où `identite-verbale.md` §7.1 la donne pour provisoire.

                🔎 Le modèle vient d'une lecture de sites comparables le
                08/12 : Isla Délice nomme son lecteur dès son H1 par un
                « on » (« Tout ce qu'on aime · Certifié Halal »), là où Le
                Petit Béret ne le nomme pas et nomme la catégorie. */}
            <p className="v-hero-signature v-fade v-fade-3">Pensée pour nos tables.</p>
            {/* ⚠️ 2026-11-24 — BOUTON PLEIN, ET C'EST UNE CORRECTION DE
                HIÉRARCHIE : il était en CONTOUR alors que « S'abonner sur
                Instagram », juste en dessous, est PLEIN. Sur une page qui
                vend, l'œil allait donc à l'action gratuite.
                📌 Ça ne contredit pas la décision du 16/10 : son argument
                (« pas deux liens de même poids ») vaut À L'INTÉRIEUR de la
                bande, entre Instagram et TikTok. La bande n'est pas touchée. */}
            <div className="v-hero-actions v-fade v-fade-4">
              <a
                className="btn-primary"
                href="/commander"
                onClick={() => trackEvent('hero_commander_click')}
              >
                Commander un pack
              </a>
            </div>
          </div>
          <div className="v-hero-cue v-fade v-fade-4" aria-hidden="true" />
        </section>

        {/* ══ 1 bis · CE QUE C'EST — le concret, factuel, rassurant ══ */}
        {/* ══ S'ABONNER — la bande réseaux devient une invitation ══

            Née le 11/10 comme une simple rangée de liens, remontée sous le
            hero le même jour, RÉÉCRITE EN INVITATION le 16/10 sur demande de
            Basekou : « les gens arrivent sur mon Insta, ils ne sont pas
            toujours abonnés ».

            Les chiffres Vercel du 16/10 valident le placement et dictent la
            forme :
            — 144 visiteurs sur 30 jours pour un compte qui a moins d'abonnés,
              donc il y a bien un écart à convertir ;
            — 78 % de REBOND : la plupart ne dépassent jamais le haut de page,
              d'où une invitation ICI et pas plus bas ;
            — 91 % de MOBILE : un bouton, large, cliquable au pouce, et pas
              deux liens de même poids. Instagram passe en bouton plein,
              TikTok reste un lien discret — on ne fait pas choisir entre
              deux portes quelqu'un qui s'apprête à partir.

            ⚠️ Pas de pop-up, et c'est un choix argumenté : avec 78 % de rebond
            déjà, une interruption modale sur un écran de téléphone pousse à
            fermer l'onglet. Le jour où Basekou veut la tester quand même,
            c'est ce bloc qu'on déplacera dans une modale, pas un autre. */}
        <section className="v-social-band" aria-labelledby="reseaux-title">
          <div className="container reveal">
            <p id="reseaux-title" className="v-social-band-title">
              La suite se raconte sur Instagram.
            </p>
            <p className="v-social-band-text">
              Les dégustations, les lots qui partent, ce qu’on change dans la
              recette. C’est là qu’on le dit, et nulle part ailleurs.
            </p>
            <p className="v-social-band-actions">
              <a
                className="btn-primary"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('abonnement_instagram_click')}
              >
                S’abonner sur Instagram
              </a>
            </p>
            <p className="v-social-band-handle">
              @{HANDLE} — aussi sur{' '}
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('abonnement_tiktok_click')}
              >
                TikTok
              </a>
            </p>
          </div>
        </section>

        <section className="v-section" id="produit" aria-labelledby="produit-title">
          <div className="container container--wide reveal reveal--left">
            <div className="v-split">
              <div className="v-split-main">
                <p className="v-eyebrow">Le produit</p>
                <h2 id="produit-title" className="v-title v-title--xl">
                  <span className="v-line"><span className="v-line-in v-line-1">De l’eau de source.</span></span>
                  <span className="v-line"><span className="v-line-in v-line-2">Du miel français.</span></span>
                </h2>
                {/* Les faits remplacent le paragraphe : ils se lisent d'un coup
                    d'œil et donnent la clarté sans imposer de lecture.
                    Traités en plaque de spécimen — intitulé discret, valeur en
                    serif, filets fins — et non en pastilles : la pastille
                    arrondie est le motif par défaut de tous les sites générés,
                    c'est ce qui donnait l'impression de gabarit. */}
                <dl className="v-specs">
                  <div className="v-spec">
                    <dt>Composition</dt>
                    <dd>Deux ingrédients</dd>
                  </div>
                  <div className="v-spec">
                    <dt>Miel</dt>
                    <dd>Pur, jamais chauffé</dd>
                  </div>
                  <div className="v-spec">
                    <dt>Contenance</dt>
                    <dd>33 cl</dd>
                  </div>
                  {/* ⚠️ 2026-12-08 — L'ORIGINE NOMMÉE, ET LA FORMULE EST
                      IMPOSÉE, PAS CHOISIE.
                      La règle du 21/10 (grille-contenu.md) interdit de
                      NOMMER LA MIELLERIE ; la seule formulation autorisée au
                      dépôt est « un apiculteur français, à une heure de
                      Lyon » — et « à une heure » est la version close le
                      30/11, qui a tranché la contradiction avec les
                      « 40 min » du flyer. Ne pas la réécrire de mémoire.
                      🔎 Ajoutée après la lecture de Blume Honey Water, qui
                      cite sa région de récolte et trois apiculteurs par leur
                      nom : la provenance nommée est la preuve la moins
                      chère du marché, et la seule que la conformité nous
                      laisse prendre telle quelle. */}
                  <div className="v-spec">
                    <dt>Origine</dt>
                    <dd>Un apiculteur français, à une heure de Lyon</dd>
                  </div>
                </dl>
                {/* La mention « miel déconseillé aux enfants de moins d'un an »
                    n'est pas répétée ici : elle figure en pied de page, et une
                    seule fois suffit. */}
              </div>

              <div className="v-split-side">
                <figure className="v-figure">
                  <img
                    src="/visuals/produit.jpg"
                    alt="Une bouteille d’eau miellée lédjé posée sur une pierre, au soleil."
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ══ 2 · L'EXPÉRIENCE — la sensation, pas l'argument ══ */}
        {/* Bande en plein cadre : même traitement que le hero — l'image porte
            le texte au lieu de le côtoyer. */}
        <section className="v-band" aria-labelledby="gout-title">
          <div className="v-band-media">
            <img
              src="/visuals/degustation.jpg"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="v-band-content container container--wide reveal reveal--up">
            <p className="v-eyebrow">À la dégustation</p>
            <h2 id="gout-title" className="v-title v-title--huge">
              <span className="v-line"><span className="v-line-in v-line-1">Frais.</span></span>
              <span className="v-line"><span className="v-line-in v-line-2">Doux.</span></span>
              <span className="v-line"><span className="v-line-in v-line-3">Léger.</span></span>
            </h2>
            <p className="v-text v-text--lead">
              On la boit glacée, à la sortie du frigo.
            </p>
          </div>
        </section>

        {/* ══ 3 · LA MARQUE — pourquoi lédjé existe. Court. ══ */}
        <section className="v-section v-section--soft" id="marque" aria-labelledby="marque-title">
          <div className="container container--wide reveal reveal--right">
            <div className="v-split">
              <div className="v-split-main">
                <p className="v-eyebrow">Pourquoi lédjé</p>
                <h2 id="marque-title" className="v-title v-title--huge">
                  <span className="v-line"><span className="v-line-in v-line-1">Une tradition,</span></span>
                  <span className="v-line"><span className="v-line-in v-line-2">remise au goût du jour.</span></span>
                </h2>
                <p className="v-text v-text--lead">
                  L’eau miellée se boit depuis longtemps. Elle n’avait jamais été
                  faite proprement.
                </p>
              </div>

              {/* « Le partage » : deux mains qui se passent la bouteille. C'est
                  la transmission — une des valeurs refondées — dite sans un mot.
                  Reprend la colonne laissée vide par le retrait de la scène
                  animée le 2026-09-09. */}
              <div className="v-split-side">
                <figure className="v-figure">
                  <img
                    src="/visuals/partage.jpg"
                    alt="Une bouteille d’eau miellée passée d’une main à une autre."
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ══ OÙ EN TROUVER — les points de vente ══

            Ajouté le 2026-12-08, dans le créneau laissé libre par le bloc
            « Événements ». Motif tiré de la lecture de Blume Honey Water :
            son localisateur de revendeurs est dans la NAVIGATION
            PRINCIPALE, avant le panier. Chez nous, le site ne disait RIEN
            des trois épiceries — donc un acheteur qui ne veut pas commander
            en ligne n'avait aucun moyen de trouver une bouteille.

            ⚠️ TROIS MAGASINS RIZE MARKET, fait `[figé 30/11]` du journal
            (« présent dans 3 épiceries » = les 3 Rize Market). Les villes
            seulement : AUCUNE ADRESSE n'existe au dépôt, et une adresse
            fausse sur un site qui encaisse se paie.
            ⚠️ Aucun lien sortant : la décision du 23/10 l'interdit avant
            paiement. Les noms suffisent, on ne clique pas ailleurs.
            📌 « Et d'autres à venir » : demandé par Basekou le 08/12. */}
        <section className="v-section" id="ou-en-trouver" aria-labelledby="ou-title">
          <div className="container container--wide reveal reveal--up">
            <p className="v-eyebrow">Où en trouver</p>
            <h2 id="ou-title" className="v-title">
              <span className="v-line"><span className="v-line-in v-line-1">Aussi en épicerie.</span></span>
            </h2>
            <p className="v-text v-text--lead">
              Dans les trois magasins Rize Market — Vaulx-en-Velin,
              Vénissieux, Saint-Priest. Et d’autres à venir.
            </p>
          </div>
        </section>

        {/* ══ RESTER EN CONTACT — l'avis en second rideau ══ */}
        <section className="v-section v-section--soft" id="contact" aria-labelledby="contact-title">
          <div className="container container--wide reveal reveal--left">
            <div className="v-split">
            <div className="v-split-main">
            <p className="v-eyebrow">Rester au courant</p>
            <h2 id="contact-title" className="v-title v-title--xl">
              On te préviendra.
            </h2>
            <p className="v-text">
              Ton email, et rien d’autre. On écrit quand les bouteilles sont prêtes.
            </p>

            {formState === 'success' ? (
              <p className="v-success" role="status">
                C’est noté — on te tient au courant. À bientôt.
              </p>
            ) : (
              <form className="v-contact-form" onSubmit={handleEmailSubmit} noValidate>
                <input
                  type="email"
                  className="v-input"
                  placeholder="ton@email.com"
                  value={email}
                  onChange={e => { setEmail(e.target.value); if (formState !== 'idle') setFormState('idle') }}
                  aria-label="Ton adresse email"
                  aria-invalid={formState === 'invalid'}
                  autoComplete="email"
                />
                {formState === 'invalid' && (
                  <p className="v-error" role="alert">Cette adresse semble incorrecte.</p>
                )}
                {formState === 'duplicate' && (
                  <p className="v-error" role="alert">Tu es déjà sur la liste — on ne t’oublie pas.</p>
                )}
                {formState === 'network' && (
                  <p className="v-error" role="alert">La connexion a échoué. Réessaie dans un instant.</p>
                )}
                <button type="submit" className="btn-primary" disabled={formState === 'loading'}>
                  {formState === 'loading' ? 'Un instant…' : 'Être prévenu'}
                </button>
                <p className="v-note">Pas de spam, désinscription en un clic.</p>
              </form>
            )}
            </div>

            {/* ══ COMMANDER — remplace la carte d'avis (2026-10-16) ══
                « Retirer les avis et remplacer par une commande » (Basekou).
                Motif : le journal du 14/10 établit qu'AUCUN chemin d'achat
                n'existait, et que 15 à 20 % des visiteurs demandaient où
                retrouver la boisson. Ce qu'on attend d'un visiteur n'est
                plus qu'il donne son avis, c'est qu'il puisse en racheter.
                La page /avis reste en ligne pour les dégustations. */}
            <aside className="v-aside v-split-side">
              <p className="v-aside-title">Tu en veux ?</p>
              <p>
                Un pack de six bouteilles, préparé le soir même et livré le
                lendemain. À Lyon pour l’instant.
              </p>
              <a
                className="btn-primary"
                href="/commander"
                onClick={() => trackEvent('accueil_commander_click')}
              >
                Commander un pack
              </a>
            </aside>
            </div>
          </div>
        </section>
        {/* ══ L'APRÈS — la table qu'on vient de quitter. Aucun texte :
            c'est la dernière image, pas un argument de plus. ══ */}
        <section className="v-outro" aria-hidden="true">
          <img
            src="/visuals/apres.jpg"
            alt=""
            loading="lazy"
            decoding="async"
          />
        </section>
      </main>

      {/* ══ 4 · L'UNIVERS — par évocation, discret ══ */}
      <SiteFooter reveal />
    </>
  )
}
