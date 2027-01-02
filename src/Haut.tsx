import { useEffect, useRef } from 'react'
import { trackEvent } from './lib/supabase'
import { VENTE } from './vente'
import { lancer } from './lib/scene'

/* ════════════════════════════════════════════════════════════════
   LE HAUT DE L'ACCUEIL (choisi par Basekou le 2027-01-01) : la bouteille ne
   bouge pas, ce sont les mains qui la tiennent qui changent.

   `index.html` pose `html[data-scene]` avant le premier affichage ; sans lui
   cette section reste cachée et l'accueil fixe s'affiche (mouvement réduit,
   JavaScript absent, robots).
   ════════════════════════════════════════════════════════════════ */
export function Haut() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || !('scene' in document.documentElement.dataset)) return
    return lancer(ref.current)
  }, [])

  return (
    <section className="h-scene" ref={ref} aria-label="lédjé, eau miellée">
      <div className="h-fixe">
        <canvas aria-hidden="true" />
        <p className="h-mot h-titre" role="heading" aria-level={1}>
          De l’eau et du miel. <br />Rien de plus.
        </p>
        <p className="h-mot h-titre">Celle que tu partages avec ceux qui comptent.</p>
        <p className="h-mot h-titre">{VENTE.promesse}.</p>
        <p className="h-action">
          <a
            className="btn-primary"
            href="/commander"
            onClick={() => trackEvent('hero_commander_click')}
          >
            {VENTE.bouton}
          </a>
        </p>
      </div>
    </section>
  )
}
