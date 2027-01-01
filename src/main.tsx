import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import Page from './Page.tsx'

/* Le chemin, nettoyé de deux façons :
   — la barre finale, pour que `/offrir/` vaille `/offrir` ;
   — le suffixe `.html`, ajouté le 2026-10-27 avec les pages par route.
     En production, Vercel réécrit `/commander` vers `/commander.html` SANS
     changer l'URL, donc ce cas ne se produit pas. Mais une arrivée directe
     sur `/commander.html` — un lien copié à la main, un aperçu local servi
     sans les réécritures — retomberait sinon sur la vitrine, en silence. */
const path = window.location.pathname.replace(/\/+$/, '').replace(/\.html$/, '')

/* 2027-01-01 : le HTML servi contient déjà le texte de la page (voir
   `scripts/pages.mjs`). React le reprend au lieu de le redessiner. Les pages
   sans texte servi (/avis, /commande-confirmee, le serveur de développement)
   et les chemins inconnus partent d'une racine vide, comme avant. */
const racine = document.getElementById('root')!
const page = (
  <StrictMode>
    <Page path={path} />
    <Analytics />
  </StrictMode>
)
if (racine.dataset.page === (path || '/')) {
  hydrateRoot(racine, page)
} else {
  racine.textContent = ''
  createRoot(racine).render(page)
}
