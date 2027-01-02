/* ════════════════════════════════════════════════════════════════
   RÉSERVER OU PAYER — un seul interrupteur (2027-01-02).

   Basekou veut tester la livraison : combien de gens commandent, sans
   encaisser, puis les recontacter quand elle ouvre (« un peu comme de la
   prévente »).

   ⛔ LE SITE LE DIT AVANT LE BOUTON, pas après : on réserve, on ne paie rien,
   la livraison ouvre bientôt. Annoncer « demain » puis répondre « pas encore »
   à celui qui commande serait une pratique commerciale trompeuse, et le
   chiffre obtenu ne vaudrait pas mieux.

   ✅ Le jour où la livraison ouvre : `RESERVATION = false`. Les textes
   « demain » et le paiement Stripe reviennent tels quels, partout.
   📌 `scripts/pages.mjs` lit ces textes par le serveur de rendu.
   ════════════════════════════════════════════════════════════════ */
export const RESERVATION = true

export const VENTE = RESERVATION
  ? {
      bouton: 'Réserver un pack — 10 €',
      promesse: 'Le pack de 6, directement chez toi, à Lyon',
      etapes: [
        ['Tu réserves', 'Un pack de six bouteilles, ou plusieurs. Tu ne paies rien.'],
        ['On t’écrit', 'Dès que la livraison ouvre, sur WhatsApp.'],
        ['On te livre', 'À Lyon et autour. Tu paies à ce moment-là.'],
      ],
      pack: 'Un pack de six bouteilles, livré à Lyon et autour. Réserve-le, tu ne paies rien maintenant.',
      titre: 'Réserver — eau miellée livrée à Lyon | lédjé',
      description:
        'Un pack de 6 bouteilles de 33 cl, 10 €. Réserve sans payer : on t’écrit dès que la livraison ouvre à Lyon et dans son agglomération.',
    }
  : {
      bouton: 'Commander un pack — 10 €',
      promesse: '6 bouteilles, livrées demain à Lyon',
      etapes: [
        ['Tu choisis', 'Un pack de six bouteilles, ou plusieurs.'],
        ['On prépare', 'Le soir même, à Lyon.'],
        ['On te livre', 'Le lendemain, à Lyon et autour.'],
      ],
      pack: 'Un pack de six bouteilles, préparé le soir même et livré le lendemain. À Lyon pour l’instant.',
      titre: 'Commander — eau miellée livrée à Lyon | lédjé',
      description:
        'Un pack de 6 bouteilles de 33 cl, 10 €. Préparé le soir même, livré le lendemain à Lyon et dans son agglomération.',
    }
