---
statut: figé
domaine: operations
maj: 2027-01-01
source: "SOT §5.1-5.4, 5.6, 5.7, 5.8 (archive 2026-07-24) — état vérifié en prod"
resume: "La technique du site : stack, fichiers clés, Supabase (pièges voulus), piège majeur Vercel, analytics, accessibilité, workflow git."
---

# Site — état technique (vérifié en prod)

**Le rôle marketing du site (refonte, copy, précommande) : `../03_marche/site-precommande.md`.** Ici : la machine.



## 🔎 2026-10-27 — Une page HTML par route : partage et indexation

**Cap donné par Basekou le 27/10** : *« prépare le site au Ramadan »* — **la north star du dossier** *(`01_adn/vision-positionnement.md`)*. C'est la période où on cherchera la marque et où on partagera son lien.

### ⛔ Le défaut corrigé, et il ne se voyait pas dans un navigateur

Ce site est une SPA. Les titres et descriptions étaient posés **en JavaScript** *(`document.title` dans un `useEffect`)*, donc **le HTML SERVI portait exactement les mêmes balises pour les cinq pages**. Et il n'y avait **aucune balise de partage** — ni `og:`, ni `twitter:`, ni canonique, ni `robots.txt`, ni `sitemap.xml`.

🔴 **AUCUN robot de prévisualisation n'exécute de JavaScript** — ni WhatsApp, ni iMessage, ni Messenger, ni Signal. ⇒ **Un lien lédjé partagé en messagerie montrait un titre générique et aucune image, quelle que soit la page.** ⚡ **Or la diffusion de lédjé passe justement par les messageries** *(Instagram 91 visites sur 105 sources identifiées, Google 11)* — chaque partage perdait donc l'essentiel de son effet.

### Comment c'est fait

**`scripts/pages.mjs`**, lancé après `vite build` *(chaîné dans le `build` du `package.json`)* : il recopie `dist/index.html` **une fois par route** en substituant titre, description, image de partage, canonique et `robots`. **Aucun autre changement** — les liens vers le JS et le CSS restent ceux de Vite.

⚠️ **`vercel.json` doit envoyer chaque route vers SON fichier AVANT le repli `/(.*) → /index.html`**, sinon le repli avale tout. Les réécritures sont évaluées dans l'ordre, la première qui matche gagne.

📌 **Une réécriture ne change PAS l'URL** : le routeur de `src/main.tsx`, qui lit `window.location.pathname`, continue d'afficher la bonne page. Il tolère en plus le suffixe `.html` depuis le 27/10 — sans ça, une arrivée directe sur `/commander.html` retomberait sur la vitrine, en silence.

⛔ **Ne plus poser de `document.title` dans les pages** : le HTML servi est la source de vérité, et l'écraser en JS remettait l'ancien titre, plus court, dans l'onglet et dans Google.

### L'image de partage — `public/og.jpg`

**1200 × 630, 76 ko.** Composée depuis la photo de dégustation validée et le wordmark officiel, aux couleurs mesurées de l'étiquette. ⚠️ **Référencée en URL ABSOLUE** : une URL relative n'est pas résolue par les robots de prévisualisation.

📌 Pour la refaire : le gabarit HTML est capturé par Chromium en 1200×630 puis converti en JPEG — ImageMagick ne sait pas rendre les SVG ici *(pas de `rsvg-convert`)*, et Pillow est cassé dans ce conteneur.

### Deux pages sont volontairement hors de Google

`/commande-confirmee` *(`noindex, nofollow`)* — indexée, elle annoncerait un paiement qui n'a pas eu lieu. Et `/avis` *(`noindex, follow`)* — c'est un formulaire, pas un contenu ; son QR circule, ça suffit.

## 🛒 2026-10-22 — Le parcours d'achat : six liens de paiement, et un mail après encaissement

**État au 22/10, après le test de Basekou en production.**

### Le parcours, dans l'ordre

1. **`/commander`** — formulaire *(packs, ville, prénom, quand, contact, canal)*. La commande est écrite dans `commandes` **avant** tout le reste : un client qui abandonne ensuite reste joignable.
2. **L'écran « Plus qu'à régler »** — **un seul bouton : payer**. Rien d'autre, et surtout aucun lien qui quitte le site.
3. **Stripe** — le lien correspond à la quantité choisie.
4. **`/commande-confirmee`** — la page d'après paiement, **et c'est là que le client prévient** par le canal qu'il a choisi.

### 🔴 L'ORDRE DE CES DEUX GESTES EST UNE DÉCISION, pas un héritage — inversion du 23/10

**Le 22/10, « prévenir » venait AVANT « payer »** *(l'idée : la discussion s'ouvre même si le paiement est abandonné)*. **Basekou a testé et tranché l'inverse** : *« il faut faire payer avant de faire envoyer le message, parce que sinon on quitte l'appli, on oublie de revenir pour payer »*.

🎯 **Le raisonnement est juste et il vaut d'être gardé : ouvrir WhatsApp ou Instagram fait SORTIR DU SITE.** Revenir régler après avoir changé d'application demande un effort que personne ne fait — et le geste gratuit était placé avant le geste payant. ⛔ **Ne pas remettre de lien sortant sur l'écran d'avant-paiement.** Après paiement, ce coût n'existe plus : l'argent est encaissé, le client peut partir où il veut.

📌 **Pas de redirection automatique vers Stripe** : on n'envoie personne sur une page de paiement sans qu'il ait appuyé.

### ⚠️ Trois pièges à connaître avant de toucher à ce parcours

**① LA QUANTITÉ NE SE PRÉ-REMPLIT PAS DANS UN PAYMENT LINK.** Aucun paramètre d'URL ne la porte. D'où **un lien par quantité**, 1 à 6 packs, dans `LIENS` (`src/Commander.tsx`). ⛔ **Ajouter un choix au-delà de 6 sans créer le lien correspondant fait disparaître le bouton de paiement** — `lienPaiement` retombe sur `null`, et la commande partirait sans moyen de payer. L'ancien lien à quantité ajustable est **désactivé** côté Stripe : c'était lui qui obligeait à ressaisir la quantité.

**② `/commande-confirmee` EST UNE PREUVE DE PAIEMENT, pas une page comme les autres.** On n'y arrive que par la redirection Stripe, qui ne se déclenche qu'après un paiement réussi. ⛔ **Ne jamais la mettre dans un menu, un bouton ou un lien du site** : ce serait annoncer un paiement qui n'a pas eu lieu. ⚠️ La redirection est écrite **en dur sur `ledje.fr`** côté Stripe ⇒ depuis un aperçu de PR, le paiement ramène en **production**, pas sur l'aperçu.

**③ UN SITE NE PEUT PAS ENVOYER UN MESSAGE À LA PLACE DU CLIENT.** On pré-remplit, il appuie. Et **Instagram n'a aucune API de DM pré-rempli** : on ouvre la conversation et on copie le texte. Chaque canal porte donc **sa** note — une note générique mentirait sur l'un des quatre *(défaut trouvé au test : le canal Téléphone affichait la consigne d'Instagram)*. Tout ça vit dans **`src/lib/canaux.ts`**, partagé par les deux pages depuis le 23/10 — un numéro de téléphone dupliqué à deux endroits, c'est celui qui dérive à la première retouche.

**④ LE MESSAGE EST ÉCRIT SUR `/commander` ET RELU SUR `/commande-confirmee`**, via `localStorage` *(clé `ledje_commande`)*. ⚠️ **La page de retour est un chargement NEUF** après le détour par Stripe : elle n'a jamais vu le formulaire. Si la mémoire manque *(navigation privée, autre appareil, stockage bloqué)*, **le bouton disparaît et seul le mail reste** — vérifié. La page ne doit pas promettre un message qu'elle ne peut pas pré-remplir.

### Le mail après paiement — `supabase/functions/commande-payee`

**Pourquoi côté serveur** : un client qui ferme l'onglet après avoir payé ne déclenche rien côté navigateur.

- Déclenchée par un **webhook Stripe** sur `checkout.session.completed` → `https://<projet>.supabase.co/functions/v1/commande-payee` *(`verify_jwt: false` — un webhook n'a pas de JWT)*.
- **Le contenu du formulaire n'est pas dans l'événement Stripe** : Stripe ne transporte que le `client_reference_id` posé par le site. La fonction **relit la ligne `commandes`** avec la clé de service. ✅ La table reste **INSERT-only pour `anon`, sans policy SELECT** : seule la clé de service relit.
- **Envoi par Resend**, avec **les mêmes secrets que `alerte-reclamation`** — rien de neuf à configurer de ce côté. *(Ne pas revenir au SMTP Zoho : bloqué sur le plan gratuit, cf. l'historique de cette fiche.)*
- **Signature vérifiée à la main** (HMAC-SHA256 sur `<t>.<corps brut>`), tolérance 5 min contre le rejeu. ⚠️ **Le corps doit être le texte brut** : un `JSON.parse` suivi d'un `JSON.stringify` invalide la signature.
- ⛔ **Sans `STRIPE_WEBHOOK_SECRET`, la fonction refuse tout** (500 `webhook_not_configured`). Le secret se colle dans les **secrets Edge Function du dashboard Supabase** — il ne peut pas être posé depuis une session IA, l'outil ouvre un formulaire dans le navigateur de Basekou.

### 🧪 Tester sans vrai paiement — le mode test de Stripe

**Demande de Basekou le 23/10** : *« j'ai pas envie de faire un vrai paiement, sachant que Stripe prennent des frais »*. ✅ **Le mode test existe pour ça : cartes fictives, aucun argent, aucun frais, illimité.**

⚠️ **MODE RÉEL ET MODE TEST SONT DEUX MONDES SÉPARÉS.** Produits, prix, liens de paiement, clients, webhooks et **secrets de signature** y sont distincts. Un objet créé dans l'un n'existe pas dans l'autre.

⛔ **Le connecteur Stripe des sessions Claude Code n'expose que le compte en MODE RÉEL** — vérifié le 23/10, une écriture en test renvoie `No account found for the provided stripe_context and livemode`. ⇒ **Les objets de test se créent à la main dans le dashboard**, bascule « Mode test » en haut à droite.

✅ **Ce qui est DÉJÀ prêt côté code** : la fonction accepte **DEUX** secrets, `STRIPE_WEBHOOK_SECRET` et `STRIPE_WEBHOOK_SECRET_TEST`, et essaie les deux. ⇒ **Un webhook de test fonctionne sans toucher au réglage du mode réel.**

⚠️ **Un paiement de test produit un VRAI mail** — c'est voulu, c'est l'intérêt du test. Il est marqué **`[TEST]`** dans l'objet et porte un bandeau d'avertissement : `livemode`, porté par l'événement, dit de quel monde il vient *(on ne le déduit pas du secret qui a validé)*.

**Les cartes de test** : `4242 4242 4242 4242` passe, `4000 0000 0000 0002` est refusée — n'importe quelle date future, n'importe quel CVC.

✅✅ **FAIT LE 27/10 : le mode test est monté et câblé.** Produit, prix à 10 € et **six liens de test** *(1 à 6 packs, même redirection que les liens réels)*, plus un **webhook de test** vers la même fonction.

### « /commander?test=1 » — rejouer le parcours sans payer

Le paramètre bascule `LIENS` sur `LIENS_TEST` *(`src/Commander.tsx`)*. ⛔ **On n'y arrive QUE par ce paramètre** : aucun lien du site n'y mène, un visiteur ordinaire ne peut pas tomber dessus, et le flag ne survit pas à une navigation. ✅ **Un bandeau voyant et hors charte l'annonce quand même** — une page qui ressemble à une vraie page de commande sans encaisser doit le dire.

⚠️ **Les liens de test ne peuvent PAS encaisser** : ils n'existent que dans le monde de test. Vérifié à l'écran le 27/10 : sans le paramètre, les liens servis sont bien les liens RÉELS et le bandeau est absent.

### 🧪 Le banc d'essai de la fonction — `banc-essai.mts`

```
node --experimental-strip-types supabase/functions/commande-payee/banc-essai.mts
```

**Pourquoi il existe** : `supabase.co` est bloqué par le proxy des sessions Claude Code, donc la fonction ne peut pas être appelée d'ici. Or elle porte la pièce la plus délicate du dispositif, et **une signature mal vérifiée ne se voit qu'en production** : soit tout est refusé *(401 silencieux, aucun mail)*, soit tout est accepté *(un faux « paiement reçu » à la demande)*.

Il simule Stripe et Resend — `Deno` et `fetch` remplacés, aucun réseau, aucun mail. **Les secrets qu'il contient sont des faux, écrits en clair exprès.** Il couvre : les deux secrets, le mauvais secret, l'absence de signature, le rejeu d'un horodatage périmé, un paiement sans référence, et un événement d'un autre type. **À relancer après toute retouche de la fonction.**

### Où regarder quand un paiement n'a pas produit de mail

1. **Stripe → l'endpoint du webhook** : chaque tentative y est gardée avec sa réponse. Un **401** = le secret manque ou ne correspond pas. Un **500 `resend_not_configured`** = secret Resend absent.
2. **Supabase → logs de la fonction** `commande-payee`.
3. Un paiement **sans `client_reference_id`** *(lien partagé à la main)* envoie quand même le mail, avec « commande non retrouvée » : c'est voulu.

## Stack

- **Front** : React 18 + TypeScript + Vite 6. CSS vanilla avec tokens dans `src/index.css` (pas de framework CSS).
- **Back** : Supabase (Postgres + RLS), pas de serveur applicatif. Client → clé `anon` (publique par design, RLS applique la sécurité).
- **Hébergement** : Vercel (projet `ledje`, équipe `wouli`). **Domaine** : ledje.fr / www.ledje.fr (redirect vers www). En prod, identité de marque appliquée.

## Fichiers clés

| Fichier | Rôle |
|---|---|
| `src/App.tsx` | Toute la page : hero (vidéo + fondu texte/voile ~5 s), Le Geste (carrousel horizontal figé au scroll), L'Origine (fond ambre + vidéo « miel qui coule » au survol/tap), teaser Bouteille (packshot), FAQ, formulaire, questionnaire, réservation Stripe, footer. Composants `Alveole`, `HexBullet`, `Photo`. Logique Supabase appelée ici. |
| `src/lib/supabase.ts` | Client + `trackEvent`, `submitEmail`, `submitSurvey`. |
| `src/index.css` | Design system complet (tokens : couleurs, typo, effets, surfaces). |
| `index.html` | **Cormorant Garamond + Lora + Inter** (Google Fonts), meta, favicon. |
| `vercel.json` | Build Vite + rewrite SPA. |
| `public/favicon.svg` | Symbole de marque (rosace fleur d'alvéoles + goutte) or sur carré émeraude. |
| `public/visuals/` | Photos produit optimisées (`geste-01/02/03.jpg`, `origine.jpg`, `bouteille.jpg`) + `origine.mp4` (vidéo au survol). |

> ⚠️ Note typo (2026-07-10) : le code déployé utilise actuellement **Cormorant Garamond + Lora**. Cette typo est **provisoire** — la refonte Inès (`../01_adn/identite-visuelle.md`) la fera évoluer vers une sans-serif affirmée. Idem le symbole (alvéole à reconsidérer).

## Supabase — IMPORTANT

- **Projet ACTUEL : `ledje`** — ref `qihlqrmbcbfzjwfegsxv`, région eu-west-3 (Paris), URL `https://qihlqrmbcbfzjwfegsxv.supabase.co`, org `basekou555's Org`.
- **Ancien projet `ddvboxgescsptvhkjgjl` = app wouli. NE PLUS JAMAIS y brancher Lédjé** (tables Lédjé supprimées, migration terminée et vérifiée).

**Schéma (3 tables, RLS activée, policy INSERT anon uniquement) :**
- `waitlist` : id (uuid pk), email (unique not null), utm_source/medium/campaign, created_at.
- `survey_responses` : id, waitlist_id (fk nullable), frequency, attraction (text[]), **entry_format** (remplace l'ancien `intent` — migration `survey_v2_entry_format` appliquée en prod), created_at.
- `page_events` : id, event_type (`page_view`, `cta_click`, `scroll_50`, `scroll_100`, `page_exit`, `stripe_click`…), time_on_page_sec, utm_source, **referrer**, **page_path**, **visit_id**, **interne**, created_at. *(Migrations `page_events_referrer_page_visite` et `page_events_interne`, 2026-11-23 — cf. Analytics ci-dessous.)* *(Les trois dernières colonnes : migration `page_events_referrer_page_visite`, 2026-11-23 — cf. Analytics ci-dessous.)*

**Pièges de sécurité (voulus — ne pas « corriger ») :**
- Policies INSERT-only pour anon (pas de SELECT) → personne ne peut lire les emails côté client.
- `submitEmail` génère l'UUID **côté client** (`crypto.randomUUID()`) et n'utilise **PAS** `.select()` après insert (sinon 401). **Ne jamais réintroduire de `.select()` après un insert anon.**
- L'advisor `rls_policy_always_true` (WARN) = voulu pour un formulaire public.
- Pas d'anti-spam (acceptable pour le test ; Turnstile/hCaptcha plus tard si besoin).

## Déploiement Vercel — PIÈGE MAJEUR

Variables d'env Vercel : `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` (projet qihlqrmbcbfzjwfegsxv). **Vite remplace `import.meta.env.VITE_*` au build et supprime le fallback → les env vars Vercel gagnent TOUJOURS.** Si la prod écrit dans le mauvais projet : cause n°1 = ces variables (corriger dans Vercel PUIS redéployer). Vérification du projet réellement compilé : fetch ledje.fr → récupérer le bundle `/assets/index-XXXX.js` → grep l'URL `*.supabase.co`.

Dev local : `.env.local` (gitignoré) avec les deux mêmes variables.

Câblage vidéo hero : `VITE_HERO_VIDEO_URL` (video autoplay muette en fond de hero) — fournir l'URL quand un clip satisfaisant existera.

## Analytics

UTM depuis le lien bio TikTok, stockés avec l'email et les événements. Événements passifs : page_view, cta_click, scroll_50, scroll_100, page_exit (+ time_on_page_sec). Pas d'outil tiers, pas de cookies invasifs. (Stratégie d'acquisition : `../03_marche/acquisition-tiktok.md`.)

### ⛔ LA SOURCE SE PERDAIT À CHAQUE CHANGEMENT DE PAGE — corrigé le 2026-11-23

**`getUtm()` lisait `window.location.search` au moment de CHAQUE événement.** Or ce site n'a pas de navigation interne : chaque lien provoque un **chargement neuf**, et la page d'arrivée n'a aucune chaîne de requête. La source était donc perdue dès le premier clic.

📊 **Mesuré le 20/11 à 19h05 (18h05 UTC)** — quatre lignes de `page_events` :

| heure | événement | utm_source |
|---|---|---|
| 18:05:15,335 | page_view | `ig` |
| 18:05:18,021 | hero_commander_click | `ig` |
| 18:05:18,365 | commander_view | **null** ← 0,344 s plus tard |

🎯 **CONSÉQUENCE À RETENIR, parce qu'elle a produit un énoncé faux : sur les 38 `commander_view` de toute la table, ZÉRO ne portait de source.** Non parce qu'aucun visiteur Instagram n'y arrive, mais parce qu'**aucun n'aurait PU y arriver avec son étiquette**. C'est un zéro structurel, qui ne mesure rien. ⛔ **Tout chiffre « par source » portant sur une page AUTRE que celle d'arrivée est faux avant le 23/11.**

✅ **Correction** : la source, le referrer externe et un `visit_id` sont lus **une fois à l'arrivée** et conservés dans `sessionStorage` (clé `ledje_visite`) pour toute la visite. Profite aussi aux formulaires (`waitlist`, `demandes`, `commandes`, `avis`), qui passent tous par `getUtm()`.

⚠️ **Le referrer est FIGÉ à l'arrivée, et c'est un piège** : après une navigation interne, `document.referrer` vaut « ledje.fr ». Relu à chaque événement, il dirait que tout visiteur de `/commander` vient de notre propre site. Seul le referrer **externe** du premier affichage est conservé.

📌 **`sessionStorage`, pas `localStorage` : une visite, pas un visiteur.** Il meurt avec l'onglet — aucun suivi durable, pas de cookie. Un second onglet est une autre visite : assumé, c'est le prix de ne pas pister les gens. Tous les accès sont en `try/catch` (navigation privée) avec repli en mémoire : la mesure dégrade, elle ne casse jamais la page.

### ⛔⛔ ORDRE DE DÉPLOIEMENT — un insert qui nomme une colonne absente échoue EN ENTIER

La migration **doit** précéder le code. Sinon ce n'est pas la nouveauté qui manque : c'est **toute la mesure qui s'arrête**, silencieusement, parce que `trackEvent` n'inspecte pas l'erreur retournée. Après toute migration de ce genre, `notify pgrst, 'reload schema';` pour rafraîchir le cache de schéma de PostgREST.

### ⚠️ UNE SESSION LOCALE ÉCRIT DANS LES MESURES DE PRODUCTION

**Contrairement à ce qu'affirmait la trame `ledje-site`** *(corrigée le 23/11)*, un `npm run build` + `vite preview` sans `.env.local` **ne tape pas dans le vide** : le repli est **codé en dur** dans `src/lib/supabase.ts`, et le bundle produit pointe sur `qihlqrmbcbfzjwfegsxv`. ⇒ **Toute navigation de test écrit de vraies lignes dans `page_events`.** *(Depuis une session cloud le proxy bloque `supabase.co`, donc l'écriture n'aboutit pas — mais sur la machine de Basekou, si.)*

### 📡 Les sources réellement observées

**Seules deux valeurs d'`utm_source` existent depuis le 01/07 : `ig` (318 événements, depuis le 28/09) et null (1159).** ⛔ **Aucun `tk`, jamais** — vérifié sans borne de date. Cause : **le lien en bio TikTok ne porte aucune étiquette** *(constat du 16/11 ; le lien est chez Basekou, pas au dépôt)*. ✅ **Vérifié le 23/11 que le site, lui, est prêt** : `ledje.fr/?utm_source=tk` répond 308 vers `www.ledje.fr` **en conservant le paramètre**, et le corps envoyé à Supabase porte bien `utm_source: "tk"` (lu sur le réseau).

📌 **Règle générale : tout lien posé hors du site doit porter sa source** — bio Instagram, bio TikTok, lien LinkedIn, QR d'affiche.

### 🙋 LE REPÈRE « C'EST MOI » — `?moi=1` (2026-11-23)

**Le but du 16/11 était de distinguer les visites de Basekou de celles des vrais clients.** `visit_id` recoud une visite, il ne dit pas **de qui** elle est. D'où le repère, demandé par Basekou le 23/11.

| geste | effet |
|---|---|
| ouvrir **`?moi=1`** une fois sur un appareil | le repère y reste (clé `ledje_moi` dans `localStorage`) |
| ouvrir **`?moi=0`** | il est retiré — prévu dès le départ : un appareil se prête, et il faut pouvoir se remettre dans la peau d'un visiteur |

⚠️ **`localStorage` ici, à l'INVERSE du choix fait pour la visite** : on veut que ça survive à la fermeture de l'onglet. C'est un **appareil** qu'on marque, pas une visite.

🎯 **Un aperçu Vercel est marqué interne sans rien demander** : personne n'achète sur une URL `*.vercel.app`, et ça évite que nos essais de PR polluent la mesure. *(Pour annuler ce choix : retirer la condition sur l'hôte dans `estInterne()`.)*

**Lecture de la colonne, et c'est le piège :**

| valeur | sens |
|---|---|
| `true` | visite marquée (Basekou, ou un aperçu) |
| `false` | visiteur ordinaire, **mesuré comme tel depuis le 23/11** |
| `null` | ligne **antérieure** au repère — ⛔ **ON NE SAIT PAS, et ça ne se lit JAMAIS comme `false`** |

⛔ **Les 1477 lignes d'avant le 23/11 restent indistinctes.** C'est irrattrapable : le repère n'existait pas. Donc **tout comptage de « vrais visiteurs » doit s'écrire `where interne is false`, jamais `where interne is not true`** — le second avale tout l'historique inconnu.

📌 **Ce que le repère n'est pas** : une identification de personne. C'est un drapeau que Basekou pose lui-même sur ses propres appareils. Aucune donnée personnelle, aucun pistage de visiteur — la règle « pas de cookies invasifs » tient.

✅ **Éprouvé au navigateur en 375 px, cycle complet** : visiteur → `?moi=1` → survit sans paramètre → survit sur `/commander` → `?moi=0` → redevenu visiteur. ⚠️ **Au moment où le repère se pose, un `page_exit` part encore à `false` : ce n'est pas un défaut, il appartient à la page qu'on quittait.**

### ⚖️ `/mentions-legales` — créée le 2026-12-03, et INCOMPLÈTE EXPRÈS

📊 **Motif mesuré** : le 01/12 à 19h30, un `page_view` sur `/mentions-legales`, **seule ligne de cette page dans toute la table**. Quelqu'un les a cherchées.

⛔ **Ce qu'il recevait était pire que rien** : le routeur n'avait pas d'entrée pour ce chemin, il retombait sur `<App />`, et l'URL répondait **200 avec la page d'accueil**.

⚠️ **L'IDENTITÉ DE L'ÉDITEUR N'EST PAS ÉCRITE, ET C'EST DÉLIBÉRÉ.** Raison sociale, statut, SIRET et adresse **ne sont nulle part dans ce dépôt** — le journal répète que « aucune donnée de ce statut n'entre dans cette fiche ». Les écrire de mémoire reviendrait à publier une identité légale fausse sur un site qui encaisse.

✅ **Garde-fou, repris du motif des réseaux dans `Chrome.tsx` : une ligne vide n'est pas rendue, et tant que `EDITEUR` est vide, AUCUN LIEN du site ne mène à cette page.** Elle reste atteignable par son URL — ce qui est déjà mieux que l'accueil servi à sa place — et elle est en `noindex`.

✅ **COMPLÉTÉE LE MÊME JOUR**, sur indication de Basekou (« tu as les infos de l'entreprise dans le drive »), depuis **deux sources officielles concordantes** du dossier Admin du Drive : l'**extrait Kbis** (Greffe de Lorient, à jour au 23/02/2023) et l'**avis de situation SIRENE** (16/04/2026). Le garde-fou s'est ouvert tout seul : le lien du pied de page est apparu, le `noindex` a été retiré, la page est passée au sitemap (5 URL indexables au lieu de 4).

⚠️ **LA MENTION « EI » EST OBLIGATOIRE, pas stylistique** : depuis le 15/05/2022, l'article R. 526-27 du Code de commerce impose d'accoler « EI » ou « Entrepreneur individuel » au nom. **Ne pas la retirer.**

⛔ **CE QU'ON N'A PAS RECOPIÉ, ET C'EST VOLONTAIRE** : l'IBAN, le BIC et le téléphone personnel figurent dans le même document du Drive, mais **ne sont pas exigés** par des mentions légales. Une page publique ne porte que le nécessaire.

✅ **ADRESSE TRANCHÉE PAR BASEKOU LE 03/12 : c'est l'adresse lyonnaise de travail qui est publiée** *(70 quai Perrache, 69002 Lyon)*, **et non le siège déclaré**. 📌 **Motif : le siège du Kbis est son domicile personnel, et il ne voulait pas le publier.**

⚠️ **CE QUE CE CHOIX NE FAIT PAS — à ne pas oublier : il ne change PAS le siège déclaré.** Le Kbis et l'avis SIRENE portent toujours **Lorient**. Tant qu'un transfert n'est pas déclaré, ou une domiciliation prise, **le site et le registre ne disent pas la même chose**. ⇒ **C'est une démarche administrative, pas une ligne de code** — à porter dans `demarches-admin.md` si on veut la fermer.

⚠️ **Et cette adresse est celle d'un TIERS** *(H7, SAS 844 791 418)* : l'afficher suppose un **droit de l'utiliser** — hébergement, domiciliation ou contrat. Basekou y a ses bureaux *(facture 2026-002 du Drive)*, mais ça se vérifie.

### 🚪 Le clic d'achat de l'en-tête est tracé depuis le 2026-12-03

⛔ **Il ne l'était pas**, et c'est la porte d'achat présente sur **toutes** les pages.

📊 **Conséquence mesurée : 2 `hero_commander_click` pour 38 `commander_view`.** On en déduisait que presque personne ne clique pour aller commander — en réalité **la plupart passaient par une porte qu'on ne comptait pas**.

🎯 **C'est la même erreur de forme que le zéro de `/commander` corrigé le 23/11** : un chiffre bas qui dit « les gens ne le font pas » alors que l'instrument ne regarde pas. ⇒ **Avant de conclure d'un petit nombre, vérifier que l'événement existe.**

✅ Nouvel événement : `header_commander_click`. Chaîne vérifiée au navigateur : `header_commander_click@/` → `page_exit` → `commander_view@/commander`.

### ⚠️ LIMITE CONNUE, ASSUMÉE : un onglet = une visite

**`visit_id` vit dans `sessionStorage`**, qui est **propre à chaque onglet**. Trois pages ouvertes en parallèle depuis un moteur de recherche produisent donc **trois visites**, pas une. Observé le 29/11 (trois onglets en 9 s) et le 02/12 (deux `visit_id` à 3 s d'écart, sans referrer).

📌 **Ce n'est pas un défaut à corriger, c'est le prix d'un choix** : `sessionStorage` mesure **une visite**, `localStorage` mesurerait **un visiteur** — donc un suivi durable, ce que le site s'interdit *(« pas de cookies invasifs »)*. ⇒ **Changer ça n'est pas une correction technique, c'est une décision de Basekou sur la nature de la mesure.**

⚠️ **Conséquence à garder en tête en lisant les chiffres : le nombre de visites est un MAJORANT du nombre de visiteurs.**

### ❓ NON ÉLUCIDÉ : le double `page_view` à la microseconde

Observé les 24, 25, 29, 30/11 et 01/12 — **huit occurrences**, deux `page_view` séparés de 1 à 554 **microsecondes**, avec **deux `visit_id` différents**.

⛔ **L'hypothèse du « double montage » (React `StrictMode`) est ÉCARTÉE par le code** : `visite()` lit le stockage, crée l'identifiant et **l'écrit avant de rendre la main**. Un second montage relirait donc le premier identifiant. Un double montage donnerait deux lignes au **même** `visit_id`.

⇒ **Deux identifiants différents veulent dire DEUX DOCUMENTS** chargés quasi simultanément (pré-visite du navigateur, robot, double requête). Trouver lequel demande une reproduction au navigateur.

📌 **Faux ami écarté au passage** : `created_at` vaut `now()`, donc deux lignes d'une **même transaction** porteraient un horodatage **identique**. Ici ils diffèrent — ce sont bien deux transactions.

*(Ne s'est pas reproduit depuis le 01/12.)*

### 📏 LE DÉFILEMENT ET LA SORTIE SONT MESURÉS SUR TOUTES LES PAGES (2026-12-08)

⛔ **Avant : seule `App.tsx` les mesurait.** `/commander`, `/offrir`, `/prestations`, `/avis` et `/mentions-legales` n'émettaient **qu'un** événement, leur `*_view`.

📊 **Conséquence mesurée du 04 au 07/12** : 16 visites entrées directement sur `/commander` n'avaient qu'une ligne — **non par désintérêt, mais parce que la page n'avait rien d'autre à dire**. ⇒ **Un visiteur qui lisait toute la page de commande laissait exactement la même trace que celui qui la fermait aussitôt.** Sur la page qui vend.

✅ **La mécanique est extraite dans `src/lib/mesure.ts` (`useMesurePage`)**, en un seul exemplaire, et appelée par les six pages. Elle émet l'événement de vue, `scroll_50`, `scroll_100` et `page_exit` avec le temps passé.

📌 **Les noms restent communs** (`scroll_50`, `scroll_100`, `page_exit`) : chaque ligne porte `page_path` depuis le 23/11, donc on distingue les pages **sans multiplier les noms**. Un nom par page aurait rendu tout comptage global impossible.

#### ⚠️ Deux défauts corrigés en l'extrayant

**(1) `beforeunload` n'est pas fiable sur mobile.** iOS ne le garantit pas quand on change d'application ou qu'on ferme l'onglet — et **91 % du trafic est mobile, dont 67 % iOS**. 📊 **Le symptôme était dans les chiffres sans qu'on l'ait nommé : 132 `page_exit` pour 662 `page_view`, soit une sortie sur cinq.**

✅ On écoute désormais **`visibilitychange` (passage à `hidden`) et `pagehide`**. 🎯 **Avantage décisif : à cet instant la page est ENCORE VIVANTE, donc la requête a le temps de partir** — un envoi pendant `beforeunload` est souvent tué avec la page. Un garde empêche le doublon, les deux événements pouvant survenir pour une même sortie.

**(2) Division par zéro sur une page plus courte que l'écran.** L'ancien calcul donnait `pct = Infinity`, donc **`scroll_50` ET `scroll_100` partaient aussitôt, sans que personne ait rien fait**. Cas réel : `/mentions-legales` sur un grand écran. ✅ **On n'émet plus rien quand il n'y a pas de quoi défiler — un faux « il a tout lu » est pire que pas de mesure.** Vérifié : page de 1750 px dans un écran de 3000 px ⇒ `mentions_legales_view` seul.

⚠️ **Les `scroll_*` et `page_exit` d'avant le 08/12 ne concernent QUE l'accueil**, et leur `page_exit` est sous-compté. **Toute comparaison avant/après est faussée** : la hausse viendra de l'instrument, pas des visiteurs.

### ⚠️ Ce qui reste aveugle

**Aucun événement ne trace un clic vers `/commander` depuis l'en-tête** : il n'existe que `hero_commander_click` (2 lignes dans toute la table). Le tunnel « arrivée → page de commande » n'a donc qu'une seule porte instrumentée sur deux.

## 📱 Réseaux sociaux dans le pied de page (ajouté le 2026-10-02)

**Une rangée d'icônes Instagram et TikTok est posée dans le `<footer>` de `App.tsx`**, entre la signature et l'adresse mail. **Icônes SVG inline** — aucune dépendance, aucun appel réseau, teinte héritée par `currentColor`. Cibles de **44 × 44 px** conformément à la règle d'accessibilité ci-dessous, pour une icône de 20 px. Liens en `target="_blank"` + `rel="noopener noreferrer"`, `aria-label` par réseau, et un événement `social_click_<réseau>` dans `page_events`.

🔴 **LES URL NE SONT PAS RENSEIGNÉES, ET C'EST VOULU.** **Les comptes TikTok et Instagram existent** *(déclaré le 28/09)* **mais aucun handle n'est écrit nulle part dans le dépôt.** ⛔ **On n'invente pas une adresse de profil : un lien faux sur un site en ligne est pire que pas de lien.**

✅ **GARDE-FOU CODÉ, PAS SEULEMENT DOCUMENTÉ : une entrée dont `url` est vide n'est pas rendue, et la rangée entière disparaît si les deux le sont.** ➡️ **Si ce fichier part en production tel quel, le pied de page est exactement celui d'avant.** **Vérifié au navigateur sur le build : 0 icône à vide, 2 icônes dès qu'une URL est posée.**

📌 **Pour activer : coller l'URL complète du profil dans `SOCIALS`, en haut de `App.tsx`. Rien d'autre à toucher.**

⚠️ **Réserve de fond, consignée et non tranchée : les deux comptes n'ont RIEN publié à ce jour** *(`../03_marche/grille-contenu.md`)*. **Un visiteur qui clique arrive sur un profil vide** — et c'est le visiteur qui vient « vérifier que c'est sérieux », ce que la vitrine existe précisément pour faire. 🎯 **La question n'est donc pas technique : elle est de savoir si on ouvre la porte avant ou après la première publication.**

## 🤖 2027-01-01 — Les pages se lisent sans JavaScript *(bloc du fil Site, PR #175, commit `64f5d66`)*

- Chaque page indexable est rendue au build (`src/entry-serveur.tsx`, `src/Page.tsx`, `scripts/pages.mjs`) puis reprise par React, pour être lue sans JavaScript, notamment par les IA. `/avis` et `/commande-confirmee` restent vides exprès.
- Données schema.org : marque, pack à 10 €.
- Blocs « où goûter », vidéo et avis dans `src/preuves.ts`, invisibles tant qu'ils sont vides.
- Zone de livraison dans `src/lib/zone.ts`.
- 📷 **Photos du site** *(01/01, 3h50, PR #176)* : images générées avec Higgsfield à partir de vraies photos de la bouteille. Les mains et les tables n'existent pas.

## Accessibilité

WCAG 2.1 AA, mobile-first (99 % du trafic = TikTok). Labels visibles, erreurs en texte, focus visible, cibles ≥ 44×44 px, un seul h1, landmarks, `prefers-reduced-motion`, focus déplacé sur le questionnaire.

## Git & workflow

- Prod : `main` (déploiement auto au merge). Vercel : preview par push, prod au merge.
- Nouvelle tâche = repartir de `origin/main` à jour, **nouvelle PR draft**, jamais empiler sur du mergé.
