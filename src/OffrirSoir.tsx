import { useState } from 'react'
import { submitDemande, trackEvent } from './lib/supabase'
import Quantite from './Quantite'

/* ════════════════════════════════════════════════════════════════
   « Offrir un soir » — choisir une date au lieu de remplir un formulaire.

   Créé le 2026-12-30 (revue validée par Basekou), à la place du formulaire
   général de /offrir. La demande part dans la même table `demandes`
   (type « offrir ») : rien à changer en base.

   ⚠️ CE QU'UNE DATE LIBRE VEUT DIRE ICI : que personne ne l'a prise, pas
   qu'elle est réservée. Le site ne peut pas relire les demandes (la table
   n'accepte que l'écriture) : quand Basekou confirme un soir, il s'ajoute à
   SOIRS_PRIS à la main. Rien n'est payé en ligne, et l'écran le dit.

   ⚠️ Les dates sont celles des trente soirs attendus à partir du 8 février
   2027, à un jour près. Le mot n'est pas écrit à l'écran : pas de registre
   religieux en façade (identite-verbale.md, 06/10).
   ════════════════════════════════════════════════════════════════ */

const PREMIER_SOIR = '2027-02-08'
const NOMBRE_DE_SOIRS = 30
const SOIRS_PRIS: string[] = []
const VISIBLES = 12

const enDate = (iso: string) => new Date(`${iso}T12:00:00`)

function listeSoirs(): string[] {
  const soirs: string[] = []
  const d = enDate(PREMIER_SOIR)
  for (let i = 0; i < NOMBRE_DE_SOIRS; i++) {
    if (d > new Date()) {
      soirs.push(
        `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
      )
    }
    d.setDate(d.getDate() + 1)
  }
  return soirs
}

const enToutesLettres = (iso: string) =>
  enDate(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })

type Etat = 'idle' | 'loading' | 'done' | 'date' | 'contact' | 'network'

export default function OffrirSoir({ mailto }: { mailto: string }) {
  const [soirs] = useState(listeSoirs)
  const [tout, setTout] = useState(false)
  const [soir, setSoir] = useState('')
  const [autre, setAutre] = useState(soirs.length === 0)
  const [autreDate, setAutreDate] = useState('')
  const [personnes, setPersonnes] = useState(50)
  const [mosquee, setMosquee] = useState('')
  const [contact, setContact] = useState('')
  const [etat, setEtat] = useState<Etat>('idle')

  const date = autre ? autreDate.trim() : soir

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!date) { setEtat('date'); return }
    if (!contact.trim()) { setEtat('contact'); return }
    setEtat('loading')
    const { error } = await submitDemande({
      type: 'offrir',
      nom: '',
      contact,
      structure: mosquee,
      dateSouhaitee: autre ? date : enToutesLettres(date),
      quantite: `${personnes} bouteilles`,
      message: '',
    })
    if (error) { setEtat('network'); return }
    trackEvent('demande_offrir')
    setEtat('done')
  }

  if (etat === 'done') {
    return (
      <p className="v-success" role="status">
        C’est reçu. On te répond avec un prix, puis on voit avec la mosquée.
      </p>
    )
  }

  return (
    <form className="v-demande" onSubmit={onSubmit} noValidate>
      {soirs.length > 0 && (
        <fieldset className="v-field">
          <legend>Quel soir ?</legend>
          <div className="v-soirs">
            {(tout ? soirs : soirs.slice(0, VISIBLES)).map(s => {
              const pris = SOIRS_PRIS.includes(s)
              const choisi = !autre && s === soir
              const d = enDate(s)
              return (
                <button
                  key={s}
                  type="button"
                  className={choisi ? 'v-soir is-on' : 'v-soir'}
                  disabled={pris}
                  aria-pressed={choisi}
                  aria-label={`${enToutesLettres(s)}${pris ? ', déjà offert' : ''}`}
                  onClick={() => { setSoir(s); setAutre(false); setEtat('idle') }}
                >
                  <span className="v-soir-jour">
                    {pris ? 'offert' : d.toLocaleDateString('fr-FR', { weekday: 'short' })}
                  </span>
                  {d.getDate()}
                  <span>{d.toLocaleDateString('fr-FR', { month: 'short' })}</span>
                </button>
              )
            })}
          </div>
          <p className="v-soirs-plus">
            {!tout && soirs.length > VISIBLES && (
              <button type="button" className="btn-skip" onClick={() => setTout(true)}>
                Voir les autres soirs
              </button>
            )}
            {!autre && (
              <button type="button" className="btn-skip" onClick={() => { setAutre(true); setEtat('idle') }}>
                Un autre jour
              </button>
            )}
          </p>
        </fieldset>
      )}
      {autre && (
        <label className="v-field">
          <span>Pour quand</span>
          <input
            type="text"
            value={autreDate}
            onChange={e => { setAutreDate(e.target.value); setEtat('idle') }}
            aria-invalid={etat === 'date'}
            placeholder="Un vendredi, une date…"
          />
        </label>
      )}
      {etat === 'date' && <p className="v-error" role="alert">Choisis d’abord un soir.</p>}

      <Quantite
        legende="Pour combien de personnes ?"
        valeur={personnes}
        min={20}
        max={100}
        pas={10}
        titre={String(personnes)}
        detail="une bouteille chacun"
        onChange={setPersonnes}
      />

      <label className="v-field">
        <span>La mosquée</span>
        <input
          type="text"
          value={mosquee}
          onChange={e => setMosquee(e.target.value)}
          placeholder="Son nom, ou la ville"
        />
      </label>
      <label className="v-field">
        <span>Comment on te répond <em>*</em></span>
        <input
          type="text"
          value={contact}
          onChange={e => { setContact(e.target.value); setEtat('idle') }}
          aria-invalid={etat === 'contact'}
          placeholder="Email ou téléphone"
        />
      </label>
      {etat === 'contact' && (
        <p className="v-error" role="alert">Il nous faut un moyen de te répondre.</p>
      )}
      {etat === 'network' && (
        <p className="v-error" role="alert">
          L’envoi a échoué. Réessaie, ou écris-nous à <a href={mailto}>basekou@ledje.fr</a>.
        </p>
      )}

      <button type="submit" className="btn-primary" disabled={etat === 'loading'}>
        {etat === 'loading'
          ? 'Un instant…'
          : !autre && soir ? `Offrir le ${enToutesLettres(soir)}` : 'Offrir un soir'}
      </button>
      <p className="v-note">Rien à payer maintenant : tu paies une fois la mosquée d’accord.</p>
    </form>
  )
}
