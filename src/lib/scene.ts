/* L'animation du haut de l'accueil (voir src/Haut.tsx) : `rendu(t)` dessine
   la scène, où t va de 0 à 1 avec le défilement. */

const borne = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const part = (t: number, a: number, b: number) => borne((t - a) / (b - a))
const doux = (t: number) => t * t * (3 - 2 * t)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

function voir(el: HTMLElement, o: number, y = 0) {
  el.style.opacity = String(o)
  el.style.transform = `translate3d(0,${y}px,0)`
  el.style.visibility = o < 0.01 ? 'hidden' : 'visible'
}

function charger(src: string, pret: () => void) {
  const im = new Image()
  im.onload = pret
  im.src = src
  return im
}

type Scene = {
  rendu: (t: number, x: CanvasRenderingContext2D, w: number, h: number) => void
  /* L'arrivée : `v` va de 0 à 1 en `duree` ms, dès que `attend` est chargée. */
  arrivee: (v: number) => void
  duree: number
  attend: HTMLImageElement
}

export function lancer(el: HTMLElement) {
  const cv = el.querySelector('canvas')!
  const x = cv.getContext('2d')
  if (!x) return
  let t = 0
  let vitesse = 0
  let image = 0
  let avant = 0
  let debut = 0
  let fini = false

  const cible = () => {
    const r = el.getBoundingClientRect()
    return borne(-r.top / Math.max(1, r.height - cv.clientHeight))
  }
  const dessiner = () => {
    /* Au-delà de 3, l'œil ne voit plus la différence et le téléphone peine. */
    const d = Math.min(window.devicePixelRatio || 1, 3)
    const w = cv.clientWidth
    const h = cv.clientHeight
    if (!w || !h) return
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) {
      cv.width = Math.round(w * d)
      cv.height = Math.round(h * d)
    }
    x.setTransform(d, 0, 0, d, 0, 0)
    x.imageSmoothingQuality = 'high'
    scene.rendu(t, x, w, h)
  }
  const reveil = () => {
    if (!image && !fini) { avant = 0; image = requestAnimationFrame(pas) }
  }
  const scene = mains(el, reveil)
  let entree = window.scrollY > 10 ? 1 : 0
  scene.arrivee(entree)

  /* Le défilement est suivi par un ressort : le mouvement a du poids, et la
     boucle s'arrête dès qu'il est posé. */
  function pas(maintenant: number) {
    const dt = avant ? Math.min(0.05, (maintenant - avant) / 1000) : 0.016
    avant = maintenant
    const but = cible()
    for (let i = 0; i < 4; i++) {
      vitesse += ((but - t) * 260 - vitesse * 31) * (dt / 4)
      t += vitesse * (dt / 4)
    }
    const pose = Math.abs(but - t) < 0.0004 && Math.abs(vitesse) < 0.002
    if (pose) { t = but; vitesse = 0 }
    if (entree < 1 && scene.attend.complete) {
      debut ||= maintenant
      /* Le visiteur défile sans attendre : l'arrivée s'efface devant lui. */
      entree = but > 0.03 ? 1 : borne((maintenant - debut) / scene.duree)
      scene.arrivee(entree)
    }
    dessiner()
    image = pose && (entree === 1 || !scene.attend.complete) ? 0 : requestAnimationFrame(pas)
  }

  window.addEventListener('scroll', reveil, { passive: true })
  window.addEventListener('resize', reveil)
  reveil()
  return () => {
    fini = true
    cancelAnimationFrame(image)
    window.removeEventListener('scroll', reveil)
    window.removeEventListener('resize', reveil)
    delete document.documentElement.dataset.sombre
  }
}

/* ── « LES MAINS CHANGENT » ──────────────────────────────────────────────
   Deux échanges, trois images (Basekou, 2027-01-01 : « un ou deux échanges
   suffit »). Elles ont la bouteille au pixel près au même endroit
   (1350 x 2400, point orange de l'étiquette en 733, 1489) : en remplacer une
   casse tout si la nouvelle n'est pas calée pareil. */
function mains(el: HTMLElement, reveil: () => void): Scene {
  const IW = 1350
  const IH = 2400
  const MURS = ['#DCD1BC', '#22482A', '#8F5E22']
  const PASSAGES = [[0.08, 0.42], [0.58, 0.92]]
  const images = [1, 2, 3].map((i) => charger(`/visuals/haut/${i}.webp`, reveil))
  const mots = [...el.querySelectorAll<HTMLElement>('.h-mot')]
  const logo = document.querySelector('.v-wordmark img')
  const racine = document.documentElement
  let chute = 1
  let ouvert = 1

  const cadre = (w: number, h: number) => {
    const large = w >= 900
    const X = large ? w * 0.42 : 0
    const W = w - X
    const s = large ? Math.max(W / IW, (h * 0.74) / 978) : Math.max(W / IW, h / IH)
    const y = large ? h * 0.53 - 1370 * s : Math.min(0, Math.max(h - IH * s, h * 0.99 - IH * s * 0.985))
    return { X, W, s, x: X + W / 2 - 675 * s, y }
  }

  return {
    attend: images[0],
    duree: 1700,
    arrivee(v) {
      const p = part(v, 0.12, 0.45)
      chute = p * p
      ouvert = 1 - Math.pow(1 - part(v, 0.45, 1), 4)
    },
    rendu(t, x, w, h) {
      const c = cadre(w, h)
      const large = w >= 900
      x.fillStyle = MURS[0]
      x.fillRect(0, 0, w, h)
      const q = PASSAGES.map(([a, b]) => doux(part(t, a, b)))
      const n = q.filter((v) => v >= 1).length
      const k = n < 2 ? q[n] : 0

      const plan = (i: number) => {
        const im = images[i]
        x.fillStyle = MURS[i]
        x.fillRect(0, 0, w, h)
        if (!im.naturalWidth) return
        x.save()
        x.beginPath()
        x.rect(c.X, 0, c.W, h)
        x.clip()
        x.drawImage(im, c.x, c.y, IW * c.s, IH * c.s)
        if (i === 2 && !large) { // le texte crème doit rester lisible sur l'ocre
          const g = x.createLinearGradient(0, 0, 0, h * 0.42)
          g.addColorStop(0, 'rgba(66,34,4,.5)')
          g.addColorStop(0.6, 'rgba(66,34,4,.34)')
          g.addColorStop(1, 'rgba(66,34,4,0)')
          x.fillStyle = g
          x.fillRect(0, 0, w, h * 0.42)
        }
        x.restore()
      }

      const gx = c.x + 733 * c.s
      const gy = c.y + 1489 * c.s
      x.save()
      if (ouvert < 1) {
        const loin = Math.hypot(Math.max(gx, w - gx), Math.max(gy, h - gy))
        x.beginPath()
        x.arc(gx, gy, ouvert > 0 ? mix(11 * c.s, loin, ouvert) : 0, 0, 7)
        x.clip()
      }
      plan(n)
      if (k > 0) { // le bord avance comme une vague, du côté de la main qui reçoit
        const A = Math.min(46, w * 0.07)
        const bord = (Y: number) =>
          mix(w + A * 1.4, -A * 1.4, k) + Math.sin((Y / h) * 5.2 + k * 5) * A + Math.sin((Y / h) * 11 - k * 4) * A * 0.25
        x.beginPath()
        x.moveTo(w + 2, 0)
        for (let Y = 0; Y <= h + 10; Y += 10) x.lineTo(bord(Y), Y)
        x.lineTo(w + 2, h)
        x.closePath()
        x.clip()
        plan(n + 1)
      }
      x.restore()

      /* L'arrivée : le point du logo tombe sur l'étiquette, puis s'ouvre. */
      if (ouvert === 0 && logo) {
        const r = logo.getBoundingClientRect()
        const u = r.width / 2208
        const e = Math.sqrt(1 + 0.5 * Math.sin(chute * Math.PI))
        const R = mix(98 * u, 16 * c.s, chute)
        x.fillStyle = '#E49A28'
        x.beginPath()
        x.ellipse(mix(r.left + 1561 * u, gx, doux(chute)), mix(r.top + 93 * u, gy, chute), R / e, R * e, 0, 0, 7)
        x.fill()
      }

      mots.forEach((b, i) => {
        const [a0, a1] = PASSAGES[i - 1] ?? [0, 0]
        const entre = i ? doux(part(t, mix(a0, a1, 0.55), a1 + 0.02)) : 1
        const sort = i < 2 ? doux(part(t, PASSAGES[i][0], mix(PASSAGES[i][0], PASSAGES[i][1], 0.42))) : 0
        voir(b, entre * (1 - sort), 18 * (1 - entre) - 18 * sort)
      })
      /* Scènes 2 et 3 : fond sombre, donc barre et bouton passent en crème. */
      const ici = k > (large ? 0.97 : 0.87) ? n + 1 : n
      if (ici > 0) racine.dataset.sombre = ''
      else delete racine.dataset.sombre
    },
  }
}
