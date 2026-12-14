---
statut: en_cours
domaine: marche
maj: 2026-12-11
source: "SOT §5.0, 5.5, 5.9 (archive 2026-07-24) — refonte décidée 2026-07-10"
resume: "Le site comme machine à convertir : refonte en cours (bouteille séduit, cristal convertit), structure de parcours, copy, écart avec l'état déployé. ➕ 01/12 : e-commerce, question ouverte [idée] le 30/11, rien de tranché. ➕ 02/12 : cristal remis sur la table (idée) ; première arrivée LinkedIn ; /mentions-legales ; double page_view, 5ᵉ date. ➕ 08/12 : faits du site du 03/12 ; pic du 5-6/12 (63 visites samedi), causé par le live de samedi avec Aboubakr. ➕ 11/12 : faits du site du 08 au 11/12 ; le trafic vient du post d'Aboubakr."
---

# Site — conversion & précommande

## Refonte du site — décisions stratégiques (2026-07-10)

Refonte en cours suite aux retours utilisateur (Valentin, cf. plus bas) et à la clarification produit. Décisions cadre :

**Nom de la boisson sur le site : « eau miellée »** (simple, direct, descriptif — c'est une *boisson*, pas un pot de miel).

**Deux produits, deux rôles :**
- **La bouteille = produit phare mis en scène** (héros visuel, émotion, rituel montré) — MAIS **non vendue en ligne** (contrainte logistique : fermentation, poids, chaîne du froid).
- **Le cristal de miel = produit de conversion**, ce qu'on **pré-vend** en ligne (sec, stable, léger, expédiable). Le site séduit avec la bouteille, convertit sur le cristal.

**Précommande (cœur business — le site finance la production industrielle) :** mécanique et tarifs dans `../02_produit/prix.md` (1 cristal = 1 €, min. 5 €, remboursé si pas de lancement). **Email** : capté automatiquement via la précommande (acheteurs) + **une ligne discrète** pour les tièdes (« Pas encore prêt ? Laisse ton email »), jamais un formulaire concurrent de la précommande. La précommande est l'action principale mise en avant.

**Header de navigation** (remplace l'ancienne bannière inutile) : logo à gauche (clic → haut de page), CTA **« Précommander »** en or à droite (visible en permanence), raccourcis = **ancres internes** qui scrollent vers les sections (rester sur la landing, ne pas casser le tunnel). Choix des 2-4 raccourcis à figer une fois les sections écrites. **Page Mosquée (audience B2B) : plus tard**, quand le canal est rodé.

**Structure de parcours (logique « questions du visiteur ») :** Hero (c'est quoi + séduire) → Pourquoi Lédjé (créer le désir, le sens) → Origine/pureté (rassurer : vrai miel français) → le rituel + la ummah (appartenance + geste comme couleur) → Précommande (agir). **Le geste n'ouvre jamais une section** — il vient en second rideau. *(Renvoi mis à jour le 2026-08-17 : cette contrainte découle désormais de deux éléments — la **hiérarchie des motivations**, qui place fraîcheur et plaisir en tête et la tradition en fin de parcours (`../01_adn/vision-positionnement.md`), et le **niveau 1 de l'architecture des messages**, qui fixe « eau + miel » comme ce qui se dit en premier (`../01_adn/identite-verbale.md`). L'ancienne règle isolée « le geste n'est jamais l'argument d'entrée » est archivée dans `../_ARCHIVE_vision-positionnement_2026-08-20.md`.)*

**Hero :** accroche = *« De l'eau fraîche, du miel pur. »* / sous-titre = *« Le rappel d'un bienfait pour la ummah. »* — ⚠️ **L'ACCROCHE N'EST PAS TRANCHÉE** (confirmé le 2026-08-19 — la décision du 24/07 a été annulée) : ce qui est en ligne est un choix provisoire, pas une décision de marque. cf. `../01_adn/identite-verbale.md`. (« bienfait » isolé = à revalider conformité avant mise en ligne, choix assumé par Basekou pour l'instant). Visuel = une personne de la cible (marqueur culturel : tenue traditionnelle, ou subtil ; **yeux jamais visibles** — lunettes, angles, flou ; visage admis au cas par cas depuis le 2026-07-30) dans un moment de vie qui respire l'équilibre ; la santé et l'appartenance passent par l'**image**, jamais par le texte. Nouvelle **vidéo Hero** à produire (brief séparé `ledje-brief-video-hero.md` — ⚠️ hors repo : séquence refus en rayon → bouteille → cristal → transmission → partage → signature).

## Copy & états du formulaire (voix Lédjé — version déployée)

- CTA : **« Je veux être prévenu »** · Label : « Ton email » · Chargement : « Un instant… »
- Succès : « C'est noté. On te prévient au lancement. » · Déjà inscrit : « Tu es déjà sur la liste — on ne t'oublie pas. »
- Email invalide : « Cet email semble incorrect. Vérifie l'adresse et réessaie. » · Échec réseau : « La connexion a échoué. Réessaie dans un instant. »
- Consentement : « En t'inscrivant, tu acceptes de recevoir nos nouvelles. Pas de spam, désinscription en un clic. »
- **Questionnaire** (après email, optionnel, bouton « Passer ») — version déployée : Q1 Fréquence (signal de réachat) : Tous les jours / Plusieurs fois par semaine / De temps en temps / Surtout pendant le Ramadan. Q2 Attraction (multi, **révisée le 2026-07-30**) : La tradition musulmane / Le goût de la boisson / **Disponible partout** / **Le prix** / Une marque qui partage mes valeurs / La composition simple et pure. *(L'option « L'accessibilité » est remplacée : elle était ambiguë — le répondant pouvait la lire comme « pas cher », alors qu'« accessible » est désormais interdit comme revendication de prix (`../01_adn/identite-verbale.md`). Le prix devient une option explicite : on ne le revendique pas, mais on mesure s'il compte. ⚠️ Les réponses collectées avant cette date sous « L'accessibilité » ne sont pas comparables aux nouvelles.)* Q3 Format d'entrée (`entry_format`) : Un pack découverte, sans engagement / Un abonnement, pour ne plus y penser / Un coffret à offrir. Fin : « Merci. À très vite. » *(Note conformité : l'option « bon pour la santé » a été refusée et remplacée par « La composition simple et pure » — allégation implicite interdite.)*
- **Réservation Stripe** (après le questionnaire, version déployée) : bloc « Tu veux une place dans la première production ? » → CTA « Je réserve ma place — 5 € » (Payment Link, acompte remboursable). Événement `stripe_click`. *(À faire évoluer vers la mécanique de précommande cristal 1 €/min. 5 €.)*

## État déployé (antérieur à la refonte)

Ordre en prod : **Hero** (vidéo plein écran ; voile + texte en fondu à ~5 s) → **Le Geste** (carrousel horizontal des 3 photos, piloté par le scroll vertical, section figée/pinned, natif, repli vertical en `prefers-reduced-motion`) → **L'Origine** (fond ambre dégradé, image → **vidéo « miel qui coule »** au survol/tap, `preload="none"`) → **Bouteille** (teaser « Bientôt », packshot sur fond émeraude profond + halo) → **FAQ** (accordéon natif `<details>`) → **Formulaire** email → **Questionnaire** → **Réservation Stripe**.

⚠️ **Cet état est antérieur à la refonte** : la nouvelle structure (nom « eau miellée », bouteille phare non vendue en ligne, précommande cristal, header de navigation, nouveau hero) **n'est pas encore implémentée**. Le site parle encore de « portion/geste » → à réaligner sur « cristal de miel » et à restructurer.

**Retours test utilisateur (Valentin, 2026-07-09)** : liste de corrections (clarté produit, CTA/conversion, hero, finition UX, textes) — matière de la refonte. Conformité maintenue : **aucune allégation santé**, même en FAQ (proposition refusée).

## Renvois

- Technique (stack, Supabase, pièges Vercel, a11y, git) : `../04_operations/site-technique.md`
- Tracking & acquisition : `acquisition-tiktok.md`

## 📦 2026-10-21 — LA LECTURE DU PACK DE 6, ET POURQUOI 6 *(descendue de la page 🎯 ÉTAT)*

⛔ **Vérifié le 21/10 : la lecture que Basekou fait de son propre pack n'était écrite NULLE PART au dépôt**, alors que c'est elle qui explique le prix.

✅ **SA LECTURE, mot pour mot (19/10) : *« je le vois comme 5 bouteilles vendues à 10 € et une offerte »*** ⇒ **10 € ÷ 5 = 2 € la bouteille PAYÉE**, soit exactement le tarif B2C événementiel. 🎯 **DONC LE PACK NE CRÉE AUCUN ÉTAGE DE PRIX NOUVEAU : il reprend un prix déjà pratiqué et y ajoute une concession EN BOUTEILLE** — le mécanisme déjà arrêté en B2B, où l'on concède en bouteilles offertes et jamais sur le prix.

📦 **POURQUOI 6 ET PAS 5 : un pack c'est 6 dans les habitudes des gens, *« comme les canettes »*.**

⚠️ **ET LA MÉCANIQUE NE S'ANNONCE PAS : le client achète un pack de 6 à 10 €. Le « 5 + 1 » est une lecture INTERNE**, pas un argument de vente.

🔴 **DEUX POINTS RESTENT OUVERTS, et ils sont pour Basekou** : ① **le plafond B2C de 2,50 € ne correspond plus à aucune vente réelle** *(rien ne se vend à l'unité en ligne)* — reste-t-il la référence, ou le pack le devient-il ? ② **la sixième bouteille est un COÛT, pas une remise** : elle se produit, se conditionne et s'étiquette ⇒ **à ≈ 5 min/bouteille, la concession se paie en marge ET en temps de production.**

✅ **RÉSERVE LEVÉE LE 21/10 : LA PR #119 EST MERGÉE** ⇒ **`../02_produit/prix.md` EST corrigé sur `main`, et `/commander` est EN PRODUCTION.** 📌 **Le site a donc enfin un chemin d'achat, et la fiche de prix dit la même chose que lui.** ⚠️ **CE QUI RESTE OUVERT, et ce n'est plus un problème d'alignement mais un arbitrage : le plafond B2C de 2,50 € ne correspond à aucune vente réelle** ⇒ **reste-t-il la référence, ou le pack devient-il le prix public ?**

## 📊 2026-11-19 — UN CLIC « COMMANDER » DEPUIS LA PAGE D'ACCUEIL, ET POURQUOI ON N'EN CONCLUT RIEN `[repris de la page ÉTAT, 20/11]`

*(Descendu de la page ÉTAT le 20/11 avant son nettoyage : ces faits n'étaient écrits que là. Sources d'origine : digests de la routine des 18-20/11 et déclarations de Basekou.)*

- **Le 19/11 à 16h39** : `page_view` → `page_exit` à 8 s → **`hero_commander_click`** → `commander_view`, puis `header_prestations_click` → `prestations_view` à 16h40. **C'est le premier déclenchement de `hero_commander_click` depuis l'ouverture de la table** *(requête sans borne de date : 1 occurrence)*. Second passage à 19h19-19h21 (défilement à 50 puis 100 %, `offrir_view`, `prestations_view`).
- ⛔ **L'explication évidente d'abord** : aucun `utm_source`, et ces créneaux tombent dans les heures de travail de Basekou ce jour-là ⇒ **rien ne permet de dire que ce n'est pas lui.** C'est exactement ce que l'instrumentation décidée le 16/11 doit lever (referrer, chemin de page, identifiant de session).
- **Repères de mesure au 20/11** : 35 `commander_view` depuis le début de la table ; 8 lignes dans la table des commandes, la dernière du 09/11 ; aucune session de paiement Stripe depuis le 09/11 à 18h23, zéro `checkout.session.completed` depuis toujours.

## 🔬 2026-11-23 — LA SOURCE SE PERD D'UNE PAGE À L'AUTRE

*(Mesuré par la routine du 23/11 dans Supabase, table `page_events` ; repris en séance Claude Code le 23/11. Basekou : « il faut faire un prompt pour la session site ».)*

✅ **Constat** : le 20/11 à 19h05, une visite arrive avec `utm_source=ig` (`page_view`), clique « Commander » (`hero_commander_click`, `ig`), quitte la page à 3 s (`page_exit`, `ig`)… et la vue de la page de commande qui suit, 0,34 s plus tard, porte **`utm_source` à `null`**. ⇒ **L'`utm_source` ne survit pas à la navigation interne.**
⚠️ **Conséquence** : « zéro `commander_view` venu d'Instagram » n'est pas un constat de terrain, c'est **une colonne qui ne peut pas le voir**. L'énoncé de la #141 *« le trafic social n'atteint jamais la page de commande »* **n'est pas mesurable en l'état** — écart signalé, il se rouvre une fois la mesure réparée.
📌 *Explication évidente écartée d'abord : ces trois arrivées `ig` du 20/11 au soir tombent le jour où Basekou était connecté à TikTok et Instagram depuis son PC ⇒ probablement un essai de son propre lien en bio. Attribuées à personne.*
➡️ **Travail confié à la session site** (brief donné à Basekou le 23/11) : garder la source tout au long de la visite, et poser l'instrumentation décidée le 16/11 (référent, chemin de page, identifiant de visite) pour distinguer le trafic de Basekou.

## ✅ 2026-11-24 — LA MESURE EST RÉPARÉE ET EN LIGNE (#151)

✅ **PR #151 fusionnée par Basekou le 24/11 à 09h19.** La source, le référent externe et un identifiant de visite sont lus **une fois à l'arrivée** et gardés pour toute la visite ; trois colonnes (`referrer`, `page_path`, `visit_id`) et un repère `interne` existent en base. ✅ **Vérifié en base sur l'aperçu le 23/11 à 13h41** (routine) : `utm_source=tk` conservé de `/` à `/commander`, même `visit_id`, `interne = true`.
⏳ **Dernier geste humain** : ouvrir le site avec **`?moi=1` une fois sur chaque appareil de Basekou**, sinon son trafic reste mêlé à celui des visiteurs.
⛔ **Piège de lecture** : `null` n'est pas `false`. Les ≈ 1 477 lignes d'avant le 23/11 restent indistinctes. Un comptage de vrais visiteurs s'écrit `where interne is false`.
⛔ **L'énoncé de la #141, « le trafic social n'atteint jamais la page de commande », est RETIRÉ** : il ne pouvait pas être mesuré, et la ligne du 20/11 le contredit. La mesure redevient possible à partir du 24/11.
⚠️ **Reste aveugle** : le clic vers `/commander` depuis l'en-tête n'est pas tracé (seul `hero_commander_click` existe). Non tranché.

## 🔬 2026-11-25/26 — Deux visites externes ont atteint la page de commande (descendu de la file ÉTAT le 29/11)

- **25/11 à 15h07 (Paris)** : une visite venue de Google, 18 événements, est allée de l'accueil aux prestations puis jusqu'à `/commander`.
- **26/11 à 11h14 (Paris)** : une visite venue d'Instagram (`l.instagram.com`) est allée jusqu'à `/commander` en ≈ 74 s, puis vers `/prestations`. **C'est la seule vue de la page de commande venue d'Instagram de toute la base**, sur 325 événements `ig` depuis le 28/09 (vérifié sans borne de date).
- **Aucune commande** : la table `commandes` reste à 8.
- ⚠️ `interne = false` veut dire « appareil non marqué », pas « ce n'est pas Basekou ». ⚠️ Le double `page_view` à la microseconde (24 et 25/11) n'est pas corrigé. Les 5 événements `tk` sont tous de Basekou (`interne = true`).

## 🔬 2026-11-29 — Première arrivée depuis Facebook, et une limite de la mesure (descendu de la file ÉTAT le 30/11)

- **29/11 à 22h42** : une visite arrive depuis Facebook (`m.facebook.com`) et s'arrête à l'accueil. **C'est la seule ligne Facebook de toute la base** (vérifié sans borne de date par la routine).
- ⚠️ **Limite de l'instrument** : le 29/11 à 01h00, trois pages ouvertes en 9 secondes depuis Google (`/prestations`, `/offrir`, `/commander`) portent **trois identifiants de visite différents**. ⇒ L'identifiant recoud une navigation dans un onglet, **pas plusieurs onglets** : un parcours en plusieurs onglets compte comme plusieurs visites. Cause non tranchée (trois onglets, ou une récupération automatique).
- ⚠️ Le double `page_view` à la microseconde est confirmé sur une troisième date (29/11). Non corrigé. `commandes` reste à 8.
- ⏳ **1/12 — `?moi=1` n'a été ouvert sur aucun autre appareil** (Basekou). Les lignes à `interne is false` peuvent donc encore venir de ses appareils.

### 📥 Descendu de la file ÉTAT le 01/12 (recopié tel quel, règle du 30/11)

- *(File ÉTAT, session Produit 30/11, 18h40)* `[idée]` 🛒 **E-COMMERCE : QUESTION OUVERTE PAR BASEKOU LE 30/11, 18h35** (« comment je pourrais faire de l'ecom avec ce produit ? »). Rappels posés en séance, rien de tranché : la décision du **10/07** (`site-precommande.md`) dit **bouteille non vendue en ligne** (fermentation, poids, chaîne du froid) et **cristal de miel = produit d'expédition** ; `/commander` existe pourtant pour la bouteille depuis le 21/10, sur Lyon. ⚠️ La limite « moins de 80 km » de `demarches-admin.md` venait du régime de dérogation, que la DDPP 69 a déclaré sans objet le 28/10 ⇒ **frein réglementaire probablement levé, non vérifié** ; le frein restant est la DLC courte et le froid. Pistes exposées : e-com local à Lyon · expédition nationale après stabilisation à froid (phase industrielle) · expédier un produit sec (cristal, ou l'assemblage de miel à diluer).

### 📥 Descendu de la file ÉTAT le 02/12 (recopié tel quel, règle du 30/11)

- *(File ÉTAT, complément de la session Produit, 01/12 17h45)* ➕ `[idée]` 🍬 **01/12, 17h35 : Basekou remet à voix haute le CRISTAL DE MIEL sur la table** (« ça fait longtemps qu'on ne s'est pas posé la question ») ; dernière ligne datée : report assumé du 08/11. Rien de rouvert formellement. ⚠️ **Mesuré le 01/12 : le code du site sur `main` (dossier `src/`) ne contient plus ni « cristal » ni « 2027 »** ; la ligne ÉTAT dit pourtant la précommande « publique » pour Ramadan 2027 ⇒ à vérifier sur le site en ligne, une absence dans le code ne prouve pas l'absence en ligne.
- *(File ÉTAT, routine 02/12 07h10)* 🔗 `[figé]` **PREMIÈRE ARRIVÉE TRACÉE DEPUIS LINKEDIN, le 01/12 à 16h00** : `visit_id 4f5ac168`, `referrer = www.linkedin.com`, `interne is false`, accueil → scroll 50 → scroll 100 → sortie à 16h39 (≈ 38 min). **Vérifié sans borne de date : 4 événements LinkedIn dans toute la table, un seul `visit_id`.** ⚠️ Aucun `commander_view`, `commandes` reste à 8 ; et le dossier dit « LinkedIn : page créée, aucun post » ⇒ origine du clic non établie, `interne is false` ne veut pas dire « pas Basekou ». ➕ **01/12 19h30 : un `page_view` sur `/mentions-legales`**, sans referrer, `interne is false` — **seule ligne de cette page dans toute la table**. ➕ **Double `page_view` à la microseconde : CINQUIÈME DATE** (01/12 12h11:00, deux `visit_id` au même instant) ⇒ huit occurrences, non corrigé. Table à 1551 lignes, waitlist 14.
- *(Digest de la routine du 03/12, la file étant pleine)* `[figé]` 🛒 **02/12 à 15h17 : une arrivée depuis Google est allée jusqu'à `/commander`** (`visit_id f44ec1bd`, `referrer = www.google.com`, `interne is false`, referrer conservé sur les 9 événements, ≈ 38 s). Vérifié sans borne de date : 5 `commander_view` à `interne is false` dans toute la table, dont 3 venus de Google (25/11, 29/11, 02/12). Aucune commande : `commandes` reste à 8.
- *(Digest de la routine du 03/12)* `[figé]` 🎵 **03/12 à 06h56 : premier `abonnement_tiktok_click` de toute la table** (1 sur 1569, vérifié sans borne de date), `visit_id b0d5b5fa`, `referrer = www.google.com`, `interne is false` ⇒ origine non établie (`?moi=1` n'est pas ouvert sur les autres appareils de Basekou).
- ✅ **03/12 — Le clic abonnement TikTok du 03/12 et l'arrivée LinkedIn du 01/12 : ce n'était pas Basekou** (déclaré le 03/12) ⇒ visites externes.

### 📥 Descendu de la file ÉTAT le 08/12 (recopié tel quel, règle du 30/11)

- *(File ÉTAT, Routine 04/12, Supabase)* [figé 04/12] 🔬 Faits du site du 03/12, relevés par la routine : ① DEUX arrivées Instagram jusqu'à /commander à 20h31 et 20h34 (utm ig, referrer [l.instagram.com](http://l.instagram.com), interne is false, accueil → commander\_view en 2,5 s puis 1,3 s) ⇒ vérifié sans borne de date : 3 commander\_view portant ig sur 329 événements ig depuis le 28/09, et 7 commander\_view à interne is false en tout ; aucune commande, commandes reste à 8. ② Première vue de /mentions-legales sur la page qui existe vraiment : 16h12, interne is false, 2 lignes de cette page dans toute la table. ③ SIX lignes sans visit\_id, sans page\_path et sans interne entre 09h47 et 10h00, les seules de cette forme depuis la mise en service de la mesure le 24/11 ⇒ deux visites invisibles à tout comptage. ④ Double page\_view à la microseconde reproduit deux fois (10h08:39, 117 µs ; 10h28:01, 288 µs), les deux sur un appareil interne = true ⇒ écart de comptage signalé et non tranché (le dossier dit 8 occurrences sur 5 dates, la requête trouve 8 paires sur 6 dates et ne voit que les lignes portant un visit\_id). ⇒ [site-precommande.md](http://site-precommande.md), [site-technique.md](http://site-technique.md)
- *(File ÉTAT, Routine 07/12, Supabase)* `[figé 07/12]` 🔴 **PIC DE TRAFIC DU 5-6/12, relevé par la routine. Samedi 05/12 : 63 visites, 182 événements, 54 visites entre 21h25 et 22h47, et 29 visites allant jusqu'à `/commander`. Dimanche 06/12 : 19 visites, 9 jusqu'à `/commander`.** Record précédent depuis la mise en service de la mesure le 24/11 : 12 visites le 03/12 ; médiane des onze jours précédents : 5 visites et 1 jusqu'à la page de commande. ⤵️ **RETOMBÉE, relevée le 08/12 : 4 visites le 07/12** (2 `commander_view`, dont celui de 18h49 à `utm=tk` et `interne = true`, donc Basekou lui-même) **et 0 le 08/12 au matin** ⇒ l'épisode est clos, sous la médiane d'avant, et sa cause n'est toujours pas écrite. Table au 08/12 : 1825 lignes, 136 `visit_id`, 99 `commander_view` dont 54 à `interne is false` ; 8 événements `tk` en tout, **tous internes**. Vérifié sans borne de date : **88 des 135 `visit_id` de la table et 46 des 97 `commander_view` tombent sur la seule fenêtre du 04 au 07/12**. ⛔ **Aucune commande ni inscription : `commandes` reste à 8 (dernière le 09/11), `waitlist` à 14 (dernière le 06/10).** ✅ Signes d'intérêt : 16 visites ont lu l'accueil jusqu'en bas, 7 ont cliqué vers Instagram ou TikTok. ⚠️ **79 des 88 visites n'ont NI referrer NI `utm_source`** ⇒ ce trafic n'est pas passé par les liens en bio et la base ne peut lui attribuer aucune plateforme ; les 9 autres viennent de Google (6, dont 3 depuis l'application Android), d'Instagram (2, `utm=ig`) et de Facebook (1). ⚠️ `interne is false` partout, ce qui veut dire « appareil non marqué », pas « pas Basekou » ; et un `visit_id` recoud une navigation, pas des onglets, donc 63 est un **majorant**. 🔴 **La cause n'est écrite nulle part : rien n'a été consigné du tournage du 3 au 6/12.** ⇒ `site-precommande.md`, `grille-contenu.md`
- ✅ **08/12 — Cause du pic du 5-6/12 donnée par Basekou : « c'est grâce au live de samedi »** (live avec Aboubakr, samedi 05/12).

### 📥 Descendu de la file ÉTAT le 11/12 (recopié tel quel, règle du 30/11)

- *(File ÉTAT, Routine 09/12, Supabase)* `[figé 10/12]` 🔬 **Faits du site du 08 au 11/12, relevés par la routine** *(ligne RÉÉCRITE le 11/12, deuxième réécriture en place plutôt qu'une ligne de plus : la file est à son plafond)***.** 🔴🔴 **⑩ ÉPISODE DU 09/12 15h45 AU 10/12 06h51, LE MEILLEUR TAUX D'INTENTION JAMAIS MESURÉ : 40 visites, toutes externes, 38 en `utm=ig` dont 29 avec `referrer = l.instagram.com`, et 31 visites sur 40 jusqu'à `/commander` — 78 %, contre 46 % pour le live du 05/12.** Étalé sur 15 heures ; 6 visites ont lu l'accueil jusqu'en bas, 3 ont ouvert le raccourci du formulaire. **⑪ ET L'ÉPISODE A CONTINUÉ TOUT LE 10/12, DE 07h54 À 22h50 : 11 visites, toutes externes, aucune à `interne = true`, 10 `commander_view` sur 9 visites distinctes — 82 %** ; 6 en `utm=ig` avec `referrer = l.instagram.com` (14h13, 16h35, 18h17, 19h33, 21h52, 22h50), 2 arrivées directes sur `/commander` sans source (09h57, 17h10), 1 venue de Google (22h02). **Toujours zéro commande, et aucune inscription nouvelle.** ✅ **Vérifié sans borne de date au 11/12 : 40 `commander_view` portant `ig` dans toute la table, sur 39 `visit_id` distincts** (31 sur la fenêtre du 09-10/12, 6 sur celle du 10-11/12, 3 avant), **480 événements `ig` depuis le 28/09, aucun interne** ; **5 `header_commander_click` dans toute la table**, le dernier le 10/12 à 16h36 ; **table : 2005 lignes, 192 `visit_id`**. **Aucune paire de `page_view` sous la seconde sur la fenêtre** : la dernière reste celle du 10/12 à 05h26. 🎯 **R13 appliquée : aucun des 454 événements `ig` n'est à `interne = true`, alors que les 10 `tk` le sont tous** ⇒ l'hypothèse « c'est Basekou » est écartée avec un motif, sans être réfutée (40 est un majorant). ✉️ **waitlist 14 → 15 : PREMIÈRE INSCRIPTION DEPUIS LE 06/10, le 10/12 à 05h57, venue de GOOGLE et non d'Instagram**, seule visite au parcours complet. ⛔ **Zéro commande**, `commandes` reste à 8 (09/11). Table au 10/12 : **1971 lignes, 181 `visit_id`, 133 `commander_view` dont 86 à `interne is false`**. ⏳ **La cause de l'épisode n'est écrite nulle part** : ni la publication, ni la plateforme, ni l'heure. 🆕 **⑩bis Forme NOUVELLE, rien conclu** : le 10/12 à 05h26:01, deux `page_view` au **MÊME** `visit_id` à **657 ms** d'écart — distincte des paires microseconde, dont les 9 occurrences sur 7 dates sont inchangées. **Faits du 08/12 :** ① **5 visites externes, toutes sur l'accueil, aucune jusqu'à `/commander`** (13h20, revenue à 21h02 avec une sortie tracée à 9 s ; 19h38 scroll 50 ; 19h43 ; 20h03 scroll 50 et 100). ② **Les 2 seuls `commander_view` du jour sont internes** : 16h16 et 18h12, `utm=tk`, `interne = true`, même `visit_id`. Vérifié sans borne de date : **10 événements `tk` dans toute la table, ZÉRO à `interne is false`** ⇒ toujours aucune arrivée tierce depuis TikTok. ③ Table : **1838 lignes, 141 `visit_id`, 101 `commander_view`** ; `commandes` reste à 8 (09/11), `waitlist` à 14 (06/10). ④ **Double `page_view` à la microseconde reproduit le 08/12 à 09h30:34, écart 1 µs**, deux `visit_id`, appareil interne, 16 s après la fusion de la #160 ⇒ 9 paires sous la milliseconde sur 7 dates, non élucidé. ⇒ `site-precommande.md`, `site-technique.md`
- ✅ **11/12 — Cause du trafic Instagram du 9-10/12 donnée par Basekou : Aboubakr a posté la première vidéo tournée ensemble, en collaboration avec lédjé** ; « ça nous a rapporté pas mal d'abonnés et pas mal de vues, d'où les vues sur le site ».
