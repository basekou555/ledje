import { useEffect, useRef } from 'react'
import { trackEvent } from './supabase'

/* ════════════════════════════════════════════════════════════════
   LA MESURE D'UNE PAGE — défilement et sortie, sur TOUTES les pages.

   Créé le 2026-12-08 sur demande de Basekou (« fais la mesure sur tout
   le site »).

   ⛔ CE QU'ON RÉPARE : seule `App.tsx` mesurait le défilement et la
   sortie. `/commander`, `/offrir`, `/prestations`, `/avis` et
   `/mentions-legales` n'émettaient QU'UN événement, leur `*_view`.

   📊 Conséquence mesurée du 04 au 07/12 : 16 visites entrées directement
   sur `/commander` n'avaient qu'une seule ligne — non par désintérêt,
   mais parce que la page n'avait rien d'autre à dire. ⇒ **un visiteur qui
   lisait toute la page de commande laissait EXACTEMENT la même trace que
   celui qui la fermait aussitôt.** Sur la page qui vend.

   📌 Les noms d'événements restent communs (`scroll_50`, `scroll_100`,
   `page_exit`) : depuis le 23/11 chaque ligne porte `page_path`, donc on
   distingue les pages SANS multiplier les noms. Un nom par page aurait
   rendu tout comptage global impossible.

   ══ DEUX DÉFAUTS CORRIGÉS AU PASSAGE ══

   ⚠️ (1) `beforeunload` NE SE DÉCLENCHE PAS DE FAÇON FIABLE SUR MOBILE.
   iOS ne le garantit pas quand on change d'application ou qu'on ferme
   l'onglet — et 91 % du trafic est mobile, dont 67 % iOS.
   📊 Le symptôme était dans les chiffres sans qu'on l'ait nommé :
   132 `page_exit` pour 662 `page_view`, soit une sortie sur cinq.
   ✅ On écoute donc `visibilitychange` (passage à `hidden`) et
   `pagehide`. Avantage décisif : à cet instant la page est ENCORE VIVANTE,
   donc la requête réseau a le temps de partir — alors qu'un envoi pendant
   `beforeunload` est souvent tué avec la page.
   ⚠️ Un garde empêche le doublon : les deux événements peuvent survenir
   pour une même sortie.

   ⚠️ (2) SUR UNE PAGE PLUS COURTE QUE L'ÉCRAN, l'ancien calcul divisait
   par zéro : `pct` valait Infinity, donc `scroll_50` ET `scroll_100`
   partaient AUSSITÔT, sans que personne ait rien fait. C'est exactement
   le cas de `/mentions-legales` sur un grand écran.
   ✅ On n'émet plus rien quand il n'y a pas de quoi défiler — un faux
   « il a tout lu » est pire que pas de mesure.
   ════════════════════════════════════════════════════════════════ */

export function useMesurePage(evenementVue: string) {
  const debut = useRef(Date.now())
  const faits = useRef({ s50: false, s100: false, sortie: false })

  useEffect(() => {
    trackEvent(evenementVue)

    const onScroll = () => {
      /* ⚠️ Hauteur défilable : zéro si la page tient dans l'écran. On ne
         prétend alors rien mesurer (cf. défaut 2 ci-dessus). */
      const defilable = document.body.scrollHeight - window.innerHeight
      if (defilable <= 0) return

      const pct = (window.scrollY / defilable) * 100
      if (!faits.current.s50 && pct >= 50) {
        faits.current.s50 = true
        trackEvent('scroll_50')
      }
      if (!faits.current.s100 && pct >= 95) {
        faits.current.s100 = true
        trackEvent('scroll_100')
      }
    }

    /* La sortie ne s'envoie qu'UNE fois : `visibilitychange` et `pagehide`
       se déclenchent tous deux sur une même fermeture. */
    const onSortie = () => {
      if (faits.current.sortie) return
      faits.current.sortie = true
      trackEvent('page_exit', Math.round((Date.now() - debut.current) / 1000))
    }
    const onVisibilite = () => {
      if (document.visibilityState === 'hidden') onSortie()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVisibilite)
    window.addEventListener('pagehide', onSortie)

    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibilite)
      window.removeEventListener('pagehide', onSortie)
    }
  }, [evenementVue])
}
