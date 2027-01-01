import { useEffect, useRef } from 'react'
import { trackEvent } from './lib/supabase'
import { lancer, type Version } from './lib/scene'

/* ════════════════════════════════════════════════════════════════
   LE HAUT DE L'ACCUEIL, EN DEUX VERSIONS (2027-01-01, Basekou :
   « un peu d'A/B testing sur ces deux animations-là »).

   — `mains`  : la bouteille ne bouge pas, les mains qui la tiennent changent ;
   — `goutte` : on part du point orange du logo et on recule jusqu'à la bouteille.

   Le tirage est fait dans `index.html`, avant le premier affichage, et gardé
   le temps de la visite (`sessionStorage`, pas de cookie). Il pose
   `html[data-haut]` ; sans lui cette section reste cachée et l'accueil fixe
   s'affiche (mouvement réduit, JavaScript absent, robots).

   Les deux versions disent LES MÊMES MOTS et portent le même bouton : seule
   l'animation change, sinon on ne saurait pas ce qu'on a comparé.

   MESURE : `haut_mains_view` / `haut_goutte_view`, puis les événements déjà en
   place, recousus par `visit_id` :
     select split_part(h.event_type, '_', 2) as version,
            count(distinct h.visit_id) as visites,
            count(distinct c.visit_id) as vers_commander
     from page_events h
     left join page_events c on c.visit_id = h.visit_id
       and c.event_type = 'commander_view' and c.created_at > h.created_at
     where h.event_type in ('haut_mains_view', 'haut_goutte_view')
       and h.interne = false
     group by 1;
   ════════════════════════════════════════════════════════════════ */
export function Haut() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const { haut, hautForce } = document.documentElement.dataset
    if (!ref.current || (haut !== 'mains' && haut !== 'goutte')) return
    if (!hautForce) trackEvent(`haut_${haut}_view`)
    return lancer(ref.current, haut as Version)
  }, [])

  return (
    <section className="h-scene" ref={ref} aria-label="lédjé, eau miellée">
      <div className="h-fixe">
        <canvas aria-hidden="true" />
        <p className="h-mot h-titre" role="heading" aria-level={1}>
          De l’eau et du miel. <br />Rien de plus.
        </p>
        <p className="h-promesse">
          <span className="h-mot h-titre">Celle que tu partages</span>{' '}
          <span className="h-mot h-titre">avec ceux qui comptent.</span>
        </p>
        <p className="h-mot h-titre h-fin">6 bouteilles, livrées demain à Lyon.</p>
        <p className="h-action">
          <a
            className="btn-primary"
            href="/commander"
            onClick={() => trackEvent('hero_commander_click')}
          >
            Commander un pack — 10 €
          </a>
        </p>
      </div>
    </section>
  )
}
