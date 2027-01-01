import { useEffect } from 'react'
import { SiteHeader, SiteFooter } from './Chrome'
import { trackEvent } from './lib/supabase'
import { useMesurePage } from './lib/mesure'

/* ════════════════════════════════════════════════════════════════
   MENTIONS LÉGALES — créées le 2026-12-03.

   📊 LE MOTIF EST UNE MESURE, PAS UNE PRÉCAUTION : le 01/12 à 19h30, un
   `page_view` sur `/mentions-legales` — la seule ligne de cette page dans
   toute la table. Quelqu'un les a cherchées.

   ⛔ ET CE QU'IL A REÇU EST PIRE QUE RIEN : le routeur n'avait pas
   d'entrée pour ce chemin, donc il retombait sur `<App />`. L'URL
   répondait **200 avec la page d'accueil** — un visiteur qui cherche une
   information légale croit que le site la cache, et un moteur voit une
   page dupliquée.

   ⚠️ CE QUI MANQUE ENCORE, ET POURQUOI ON NE L'A PAS INVENTÉ ══════════

   Des mentions légales exigent l'identité de l'éditeur : raison sociale,
   statut, SIRET, adresse. **Ces données ne sont NULLE PART dans ce dépôt,
   et c'est VOULU** — le journal répète que « aucune donnée de ce statut
   n'entre dans cette fiche ». Les écrire de mémoire, ce serait publier
   une identité légale fausse sur un site qui encaisse.

   ✅ D'où le garde-fou, repris du motif déjà employé pour les réseaux
   dans `Chrome.tsx` : **une ligne vide n'est pas rendue**, et tant que
   l'éditeur n'est pas renseigné, AUCUN LIEN du site ne mène ici.
   ➡️ Pour activer : remplir `EDITEUR` ci-dessous. Le lien du pied de page
   apparaît alors tout seul, rien d'autre à toucher.

   📌 Ce qui est déjà sûr et donc écrit : l'hébergeur (Vercel, vérifiable
   depuis le déploiement), l'adresse de contact, et l'avertissement miel
   qui figure déjà au pied de chaque page.
   ════════════════════════════════════════════════════════════════ */

/* ⛔ NE RIEN INVENTER ICI. Chaque champ laissé vide disparaît de la page.

   ✅ RENSEIGNÉ LE 2026-12-03, sur indication de Basekou (« tu as les infos
   de l'entreprise dans le drive »), depuis DEUX SOURCES OFFICIELLES
   CONCORDANTES du dossier Admin du Drive :
     — extrait Kbis, Greffe de Lorient, à jour au 23/02/2023 ;
     — avis de situation au répertoire SIRENE du 16/04/2026.
   Le document « Identité de facturation — lédjé » du même dossier les
   récapitule et tranche l'adresse à porter.

   ⚠️ LA MENTION « EI » EST OBLIGATOIRE, ce n'est pas un style : depuis le
   15/05/2022, l'article R. 526-27 du Code de commerce impose d'accoler
   « EI » ou « Entrepreneur individuel » au nom. Ne pas la retirer.

   ⛔ CE QU'ON N'A PAS RECOPIÉ, ET C'EST VOLONTAIRE : l'IBAN, le BIC et le
   téléphone personnel figurent dans le même document du Drive mais ne sont
   PAS exigés par les mentions légales. Une page publique ne porte que le
   nécessaire. */
export const EDITEUR = {
  /** Raison sociale ou nom de l'entrepreneur individuel. */
  nom: 'DIABY Basekou — EI',
  /** Forme juridique. */
  statut: 'Entrepreneur individuel',
  /** Numéro SIRET, 14 chiffres. */
  siret: '852 085 562 00019',
  /** ⚠️ ADRESSE LYONNAISE DE TRAVAIL, choisie par Basekou le 03/12
      (« mets l'adresse de h7 plutôt ») À LA PLACE DU SIÈGE DÉCLARÉ.

      📌 Motif : le siège du Kbis est son DOMICILE PERSONNEL, et il ne
      voulait pas le publier. C'est son choix, et il est légitime.

      ⚠️ CE QUE CE CHOIX NE FAIT PAS, ET IL FAUT LE SAVOIR : il ne change
      PAS le siège déclaré. Le Kbis et l'avis SIRENE portent toujours
      Lorient. Tant que le transfert n'est pas déclaré (ou une
      domiciliation prise), le site et le registre ne disent pas la même
      chose — c'est une démarche, pas une ligne de code.

      ⚠️ Et cette adresse est celle d'un TIERS (H7, SAS 844 791 418) :
      l'afficher suppose un droit de l'utiliser — hébergement,
      domiciliation ou contrat. Basekou y a ses bureaux, cf. la facture
      2026-002 du Drive, mais ça se vérifie. */
  adresse: '70 quai Perrache, 69002 Lyon',
  /** Responsable de la publication, si différent du nom. */
  publication: '',
  /** Immatriculation au registre du commerce. */
  rcs: 'Lorient 852 085 562',
}

/** La page n'est complète — donc liable — que si l'éditeur est identifié. */
export const MENTIONS_COMPLETES =
  EDITEUR.nom.trim() !== '' && EDITEUR.siret.trim() !== '' && EDITEUR.adresse.trim() !== ''

const HEBERGEUR = {
  nom: 'Vercel Inc.',
  adresse: '440 N Barranca Ave #4133, Covina, CA 91723, États-Unis',
  site: 'https://vercel.com',
}

export default function MentionsLegales() {
  /* 2026-12-08 : défilement et sortie mesurés ici aussi, via le crochet
     commun `useMesurePage` (`src/lib/mesure.ts`). Cette page n'émettait
     qu'un seul événement — un visiteur qui la lisait entière laissait la
     même trace que celui qui la fermait aussitôt. */
  useMesurePage('mentions_legales_view')

  const lignes = [
    ['Dénomination', EDITEUR.nom],
    ['Forme juridique', EDITEUR.statut],
    ['SIRET', EDITEUR.siret],
    ['RCS', EDITEUR.rcs],
    /* ⚠️ « Adresse », et SURTOUT PAS « Adresse du siège » : depuis le
       03/12 on publie l'adresse lyonnaise de travail, alors que le siège
       déclaré reste Lorient. L'étiquette « siège » affirmerait donc une
       FAUSSETÉ sur une page légale. */
    ['Adresse', EDITEUR.adresse],
    ['Responsable de la publication', EDITEUR.publication],
  ].filter(([, v]) => v.trim() !== '')

  return (
    <>
      <SiteHeader />

      <main className="v-page" id="top">
        <section className="v-section v-page-head" aria-labelledby="ml-title">
          <div className="container container--wide">
            <p className="v-eyebrow">Informations légales</p>
            <h1 id="ml-title" className="v-title v-title--huge">Mentions légales</h1>

            <h2 className="v-title v-title--xl">Éditeur du site</h2>
            {lignes.length > 0 ? (
              <dl className="v-specs">
                {lignes.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              /* ⚠️ Message honnête plutôt qu'une identité inventée. Il ne
                 s'affiche que tant que `EDITEUR` est vide — et tant qu'il
                 s'affiche, aucun lien du site ne mène ici. */
              <p className="v-text">
                Ces informations sont en cours de publication. En attendant,
                écris-nous à <a href="mailto:basekou@ledje.fr">basekou@ledje.fr</a> :
                on répond.
              </p>
            )}

            <h2 className="v-title v-title--xl">Contact</h2>
            <p className="v-text">
              <a href="mailto:basekou@ledje.fr">basekou@ledje.fr</a>
            </p>

            <h2 className="v-title v-title--xl">Hébergement</h2>
            <p className="v-text">
              Le site est hébergé par {HEBERGEUR.nom}, {HEBERGEUR.adresse} —{' '}
              <a href={HEBERGEUR.site} target="_blank" rel="noopener noreferrer">
                vercel.com
              </a>.
            </p>

            <h2 className="v-title v-title--xl">Données personnelles</h2>
            <p className="v-text">
              Les informations que tu laisses dans un formulaire (ville, nom,
              moyen de te répondre, message) servent uniquement à traiter ta
              demande et à te répondre. Elles ne sont ni vendues ni transmises
              à des tiers. Pour les consulter, les corriger ou les faire
              effacer, écris à <a href="mailto:basekou@ledje.fr">basekou@ledje.fr</a>.
            </p>
            <p className="v-text">
              Le site mesure sa fréquentation (pages vues, provenance du lien
              cliqué) sans cookie publicitaire et sans profil de visiteur. Le haut
              de la page d’accueil existe en deux versions, montrées au hasard ;
              le choix est oublié à la fermeture de l’onglet.
            </p>

            <h2 className="v-title v-title--xl">Produit</h2>
            <p className="v-text">
              Le miel est déconseillé aux enfants de moins d’un an.
            </p>

            <p className="v-page-actions">
              <a className="btn-ghost" href="/">Retour à l’accueil</a>
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
