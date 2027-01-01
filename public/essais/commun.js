// Essais d'animation de l'accueil (2027-01-01). Jamais en production : voir vite.config.ts.
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches
const borne = (v,a=0,b=1)=>Math.min(b,Math.max(a,v))
const part = (t,a,b)=>borne((t-a)/(b-a))
const doux = t=>t*t*(3-2*t)
const mix = (a,b,t)=>a+(b-a)*t
// La position de défilement, adoucie par un ressort de Motion.
function suivre(scene, rendu){
  let dernier = calme ? 1 : 0
  const brut = Motion.motionValue(dernier)
  const lisse = Motion.springValue(brut,{stiffness:150,damping:30,mass:.5})
  if(calme){ scene.style.height='100svh' }
  else {
    Motion.scroll(p=>brut.set(p),{target:scene,offset:['start start','end end']})
    lisse.on('change',v=>{dernier=borne(v);rendu(dernier)})
  }
  addEventListener('resize',()=>rendu(dernier))
  rendu(dernier)
}
function toile(c){
  const d=Math.min(devicePixelRatio||1,2), w=c.clientWidth, h=c.clientHeight
  if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
  const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return [x,w,h]
}
function couvrir(x,im,X,Y,W,H,z=1,py=.5){
  const iw=im.naturalWidth||im.width, ih=im.naturalHeight||im.height, s=Math.max(W/iw,H/ih)*z
  x.drawImage(im,X+(W-iw*s)/2,Y+(H-ih*s)*py,iw*s,ih*s)
}
const voir=(el,o,y=0)=>{el.style.opacity=o;el.style.transform=`translate3d(0,${y}px,0)`;el.style.visibility=o<.01?'hidden':'visible'}
