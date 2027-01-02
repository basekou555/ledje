import { VENTE } from './vente'
import { Haut } from './Haut'
import { useEffect, useRef, useState } from 'react'
import { submitEmail, trackEvent } from './lib/supabase'
import { useMesurePage } from './lib/mesure'
import { avis, degustations, paroles, paroleSignee, video } from './preuves'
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

/* La vague de l'étiquette : la ligne qui y sépare le crème clair du miel. */
function Vague({ className = '' }: { className?: string }) {
  return (
    <svg className={`v-vague ${className}`} viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 48C170 112 360 124 560 92 800 54 960 6 1200 0V121H0Z" />
    </svg>
  )
}

export default function App() {
  const [email, setEmail] = useState('')
  const [formState, setFormState] = useState<FormState>('idle')

  /* 2026-12-08 : cette mécanique vivait ici, en un seul exemplaire, et
     l'accueil était donc la SEULE page mesurée. Elle est extraite telle
     quelle dans `src/lib/mesure.ts` pour servir à toutes les pages —
     avec deux défauts corrigés au passage, documentés là-bas :
     `beforeunload` peu fiable sur mobile, et la division par zéro sur une
     page plus courte que l'écran. */
  useMesurePage('page_view')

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
        <Haut />
        <section className="v-hero" aria-labelledby="hero-title">
          <div className="v-hero-media" aria-hidden="true">
            {VIDEO_URL && !reduced ? (
              <video src={VIDEO_URL} autoPlay muted loop playsInline preload="metadata" />
            ) : (
              /* `lazy` : quand l'animation prend la place de ce
                 haut de page, sa photo n'est pas téléchargée pour rien. */
              <img src="/visuals/hero.jpg" alt="" loading="lazy" decoding="async" />
            )}
            <Vague className="v-vague--hero" />
          </div>
          <div className="v-hero-content">
            <p className="v-hero-kicker v-fade v-fade-1">Eau miellée</p>
            {/* 2026-12-30 : le grand logo quitte le haut de page (validé par
                Basekou). Il prenait la place de la bouteille, et il est déjà
                dans la barre et sur l'étiquette. */}
            {/* L'accroche se dévoile ligne par ligne, chaque ligne montant
                de derrière un masque — plus habité qu'un simple fondu. */}
            <h1 id="hero-title" className="v-hero-title">
              <span className="v-line"><span className="v-line-in v-line-1">De l’eau et du miel.</span></span>
              <span className="v-line"><span className="v-line-in v-line-2">Rien de plus.</span></span>
            </h1>
            {/* La promesse, choisie par Basekou le 2027-01-01. Elle parle des
                gens, jamais du corps : rien autour ne doit évoquer un soin ou
                un bienfait (conformite.md). */}
            <p className="v-hero-promesse v-fade v-fade-4">
              Celle que tu partages avec ceux qui comptent.
            </p>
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
                {VENTE.bouton}
              </a>
              <p className="v-note">{VENTE.promesse}</p>
            </div>
          </div>
          <div className="v-hero-cue v-fade v-fade-4" aria-hidden="true" />
        </section>

        {/* ══ L'ORDRE DE LA PAGE (2027-01-02) ══
            Basekou : « l'ordre des sections, on n'y a pas trop réfléchi ».
            Sur 261 visites de l'accueil en 35 jours, une sur trois atteint le
            milieu de la page. La première moitié répond donc à tout ce qu'il
            faut pour se décider, dans l'ordre où on se le demande :
            c'est pour moi ? ça a quel goût ? il y a quoi dedans ? je l'ai
            comment ? La seconde donne envie d'y croire (qui, le partage),
            puis ouvre les autres portes (événements, email, Instagram). */}
        {/* ══ LES TROIS GAINS (2027-01-01) ══
            Demande de Basekou : dire à qui on s'adresse et ce qu'on y gagne.
            Le choix, la clarté, le bien autour de soi. Aucun ne parle du
            corps (docs/01_adn/conformite.md), et ça doit le rester. */}
        {/* ── Gain 1 · le choix ── */}
        <section className="v-section v-section--green v-lettres" id="choix" aria-labelledby="choix-title">
          <div className="container container--wide reveal reveal--left">
            <div className="v-split v-split--centre">
              <div className="v-split-main">
                <h2 id="choix-title" className="v-title v-title--huge">
                  Quand rien dans le frigo ne te ressemble.
                </h2>
                <p className="v-text v-text--lead">
                  Tu voulais autre chose qu’un soda. Voilà une boisson issue
                  de notre communauté.
                </p>
              </div>
              <div className="v-split-side">
                <figure className="v-figure">
                  <img
                    src="/visuals/frigo.jpg"
                    alt="Des bouteilles d’eau miellée lédjé au frigo."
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
            <h2 id="gout-title" className="v-title v-title--huge">
              Jamais goûté ?
            </h2>
            <p className="v-text v-text--lead">
              De l’eau bien fraîche, avec la douceur du miel. On la boit
              glacée, à la sortie du frigo.
            </p>
          </div>
        </section>

        {/* ── Gain 2 · la clarté ── */}
        <section className="v-section" id="produit" aria-labelledby="produit-title">
          <div className="container container--wide reveal reveal--left">
            <div className="v-split">
              <div className="v-split-main">
                <p className="v-eyebrow">Dans la bouteille de 33 cl</p>
                <h2 id="produit-title" className="v-title v-title--xl">
                  Pour ceux qui lisent la composition.
                </h2>
                {/* 2027-01-02, Basekou : l'ancien tableau (« Composition : deux
                    ingrédients ») manquait de clarté. On lit la bouteille,
                    un ingrédient par ligne. ⛔ Pas de pourcentage ici tant que
                    celui de l'étiquette n'est pas recalé (eau-miellee-33cl.md). */}
                <ul className="v-compo">
                  <li className="v-spec">
                    <strong>De l’eau de source</strong>
                  </li>
                  <li className="v-spec">
                    <strong>Du miel français</strong>
                    <span>Pur, jamais chauffé</span>
                  </li>
                  <li className="v-spec">
                    <strong>Rien d’autre</strong>
                    <span>Sans conservateur</span>
                  </li>
                </ul>
                <p className="v-text">Tu sais ce que tu bois.</p>
                {/* La mention « miel déconseillé aux enfants de moins d'un an »
                    n'est pas répétée ici : elle figure en pied de page, et une
                    seule fois suffit. */}
              </div>

              <div className="v-split-side">
                <figure className="v-figure v-figure--point">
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

        {/* ══ OÙ GOÛTER · LA VIDÉO · LES AVIS (2026-12-30) ══
            Les trois blocs vivent de `preuves.ts` et ne s'affichent que
            remplis : aucune date, aucun mot d'exemple en ligne. */}
        {degustations.length > 0 && (
          <section className="v-section" id="gouter" aria-labelledby="gouter-title">
            <div className="container">
              <h2 id="gouter-title" className="v-title v-title--xl">Goûte avant de commander.</h2>
              <p className="v-text">On est là, avec des bouteilles fraîches.</p>
              <ul className="v-dates">
                {degustations.map(d => (
                  <li key={d.jour + d.lieu}>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.adresse)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('gouter_adresse_click')}
                    >
                      <time dateTime={d.jour}>
                        <strong>{Number(d.jour.slice(8))}</strong>
                        {new Date(`${d.jour}T12:00:00`).toLocaleDateString('fr-FR', { month: 'short' })}
                      </time>
                      <span>
                        <strong>{d.lieu}</strong>
                        {d.horaires} · Voir l’adresse
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
        {video && (
          <section className="v-section v-section--soft" aria-label="La préparation">
            <div className="container">
              <video className="v-prepa" src={video} controls muted playsInline preload="metadata" />
            </div>
          </section>
        )}
        {paroles.length > 0 && (
          <section className="v-section v-section--miel v-paroles" aria-labelledby="paroles-title">
            <div className="container container--wide">
              <h2 id="paroles-title" className="v-eyebrow">Ce qu’on nous dit en la goûtant</h2>
              {paroleSignee && (
                <blockquote className="v-parole-signee">
                  <p>« {paroleSignee.texte} »</p>
                  <footer>{paroleSignee.qui}</footer>
                </blockquote>
              )}
              <ul>
                {paroles.map(p => <li key={p}>« {p} »</li>)}
              </ul>
              <p className="v-note">Paroles entendues lors de nos ventes et dégustations.</p>
            </div>
          </section>
        )}
        {avis.length > 0 && (
          <section className="v-section v-section--soft" aria-labelledby="avis-title">
            <div className="container">
              <h2 id="avis-title" className="v-title v-title--xl">Ils l’ont goûtée.</h2>
              {avis.map(a => (
                <blockquote className="v-citation" key={a.texte}>
                  <p>« {a.texte} »</p>
                  <footer>{a.prenom}, {a.ville}</footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {/* ══ COMMENT ÇA SE PASSE — lever le doute juste avant l'achat ══ */}
        <section className="v-section v-section--soft" id="etapes" aria-labelledby="etapes-title">
          <div className="container container--wide">
            <h2 id="etapes-title" className="v-title v-title--xl">Directement chez toi.</h2>
            <ol className="v-steps">
              {VENTE.etapes.map(([titre, texte], i) => (
                <li className="v-step" key={titre}>
                  <span className="v-step-num" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="v-step-title">{titre}</h3>
                    <p className="v-text">{texte}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a
              className="btn-primary v-etapes-action"
              href="/commander"
              onClick={() => trackEvent('accueil_etapes_commander_click')}
            >
              {VENTE.bouton}
            </a>
          </div>
        </section>

        {/* ══ LA MARQUE — pourquoi lédjé existe. Court. ══ */}
        <section className="v-section v-section--green v-lettres" id="marque" aria-labelledby="marque-title">
          <div className="container container--wide reveal reveal--right">
            <h2 id="marque-title" className="v-eyebrow">Pourquoi lédjé</h2>
            {/* Mots de Basekou, choisis le 2027-01-01 (variante A). */}
            <blockquote className="v-mot">
              <p>
                « Une boisson de notre communauté, et je ne la connaissais pas. J’ai goûté, et je me
                suis dit&nbsp;: pourquoi personne ne boit ça&nbsp;? »
              </p>
              <footer>Basekou, à Lyon</footer>
            </blockquote>
            <p className="v-text v-text--lead">Une tradition, remise au goût du jour.</p>
          </div>
        </section>

        {/* ── Gain 3 · le bien autour de soi ──
            Idée de Basekou : « tu veux du bien pour toi et pour les gens
            autour de toi ». Le bien est ici un GESTE (donner, partager),
            jamais un effet de la boisson. Texte à l'essai, à valider. */}
        <section className="v-section v-section--miel" id="partage" aria-labelledby="partage-title">
          <Vague className="v-vague--haut" />
          <div className="container container--wide reveal reveal--right">
            <div className="v-split v-split--centre">
              <div className="v-split-main">
                <h2 id="partage-title" className="v-title v-title--huge">
                  Le bien, ça se partage.
                </h2>
                <p className="v-text v-text--lead">
                  Une bouteille pour toi. Les autres, pour ceux qui sont autour
                  de toi.
                </p>
                <a
                  className="btn-primary"
                  href="/commander"
                  onClick={() => trackEvent('accueil_partage_commander_click')}
                >
                  {VENTE.bouton}
                </a>
              </div>
              <div className="v-split-side">
                <figure className="v-figure">
                  <img
                    src="/visuals/partage.jpg"
                    alt="Quelqu’un ouvre une bouteille d’eau miellée lédjé."
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ══ ÉVÉNEMENTS — l'appel vers /prestations ══

            Ajouté le 2026-10-08 : la page prestations existait mais n'était
            annoncée QUE par l'en-tête, et un prospect qui arrive sur
            l'accueil ne clique pas forcément dans la barre. Ici c'est un
            APPEL, pas la page : trois lignes et un lien, le détail vit sur
            /prestations.

            ⚠️ Volontairement, ce bloc ne parle PAS du canal mosquée. Sa
            section d'accueil avait été retirée le 06/10 quand il est devenu
            une page, et la façade est précisément l'endroit le plus sensible
            au regard de la règle du 06/10 sur le registre religieux
            (docs/01_adn/identite-verbale.md). Le lien « Offrir » de l'en-tête
            reste, lui, présent sur toutes les pages — la porte existe déjà. */}
        <section className="v-section" id="evenements" aria-labelledby="evenements-title">
          <div className="container container--wide reveal reveal--right">
            <div className="v-split">
              <div className="v-split-main">
                <p className="v-eyebrow">Événements</p>
                <h2 id="evenements-title" className="v-title v-title--xl">
                  <span className="v-line"><span className="v-line-in v-line-1">Tu organises</span></span>
                  <span className="v-line"><span className="v-line-in v-line-2">quelque chose ?</span></span>
                </h2>
                <p className="v-text v-text--lead">
                  Kermesse, fête d’école, journée portes ouvertes : on apporte
                  de l’eau miellée fraîche, et on s’adapte à ton
                  organisation.
                </p>
              </div>

              <aside className="v-aside v-split-side">
                <p className="v-aside-title">Quatre façons de faire</p>
                <p>
                  On vient faire goûter, on fournit les bouteilles, on met
                  ton nom sur l’étiquette, ou on apporte carafes et verres.
                  Elles se combinent.
                </p>
                <a
                  className="btn-ghost"
                  href="/prestations"
                  onClick={() => trackEvent('accueil_prestations_click')}
                >
                  Voir les formules
                </a>
              </aside>
            </div>
          </div>
        </section>

        {/* ══ RESTER EN CONTACT — l'avis en second rideau ══ */}
        <section className="v-section v-section--soft" id="contact" aria-labelledby="contact-title">
          <div className="container container--wide reveal reveal--left">
            <div className="v-split">
            <div className="v-split-main">
            <p className="v-eyebrow">Rester au courant</p>
            <h2 id="contact-title" className="v-title v-title--xl">
              Pas maintenant ?
            </h2>
            {/* 2026-12-30 : disait « on écrit quand les bouteilles sont
                prêtes », à côté d'un bouton qui les vend déjà. */}
            <p className="v-text">
              Laisse ton email. On t’écrit quand il y a du nouveau.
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
              <p>{VENTE.pack}</p>
              <a
                className="btn-primary"
                href="/commander"
                onClick={() => trackEvent('accueil_commander_click')}
              >
                {VENTE.bouton}
              </a>
            </aside>
            </div>
          </div>
        </section>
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

            2027-01-02 : tout en bas (accord de Basekou). Les gens viennent
            d'Instagram : les y renvoyer au milieu de la page les perd.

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
