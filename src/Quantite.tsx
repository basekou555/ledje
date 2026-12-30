/* Le choix d'une quantité au pouce : moins, plus, et ce que ça représente.
   Créé le 2026-12-30 pour /commander (packs) et /offrir (personnes). */
type Props = {
  legende: string
  valeur: number
  min: number
  max: number
  pas?: number
  titre: string
  detail: string
  onChange: (n: number) => void
}

export default function Quantite({ legende, valeur, min, max, pas = 1, titre, detail, onChange }: Props) {
  return (
    <fieldset className="v-field">
      <legend>{legende}</legend>
      <div className="v-quantite">
        <button
          type="button"
          aria-label="Moins"
          disabled={valeur <= min}
          onClick={() => onChange(Math.max(min, valeur - pas))}
        >
          <span aria-hidden="true">−</span>
        </button>
        <p aria-live="polite">
          <strong>{titre}</strong>
          <span>{detail}</span>
        </p>
        <button
          type="button"
          aria-label="Plus"
          disabled={valeur >= max}
          onClick={() => onChange(Math.min(max, valeur + pas))}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>
    </fieldset>
  )
}
