import { renderToString } from 'react-dom/server'
import Page from './Page.tsx'

/* Le texte d'une page, sans navigateur. Appelé au build par
   `scripts/pages.mjs`, jamais chargé par un visiteur. */
export function rendre(path: string): string {
  return renderToString(<Page path={path} />)
}
export { VENTE, RESERVATION } from './vente'
