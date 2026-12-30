---
statut: hypothèse
domaine: operations
maj: 2026-12-30
source: "Session Claude Code du 2026-10-21 (17h-18h CEST, branche claude/exciting-babbage-hm0xps), construite sur chaine-contenu.md, contenu-drive.md, grille-contenu.md, conformite.md, identite-visuelle.md, le decisions-log (2026-08-20 → 2026-10-17) et le SOT archivé (Partie 6). PROPOSITION — rien n'y est tranché par Basekou."
resume: "Le système rushes → pièces : trois objets (le rush indexé, la recette, le gabarit de format), six étapes dont trois outillées dans tools/contenu/, ce que le cerveau impose déjà, le premier lot proposé sur les trois gisements, et dix arbitrages — cinq rendus par Basekou le 21/10 au soir (PC, Bureau + disque, tiers, conformité cas par cas), cinq ouverts. ➕ § 11 (13/11) : le premier test d'accroches mesuré (S-09) — l'ouverture à la voix garde le mieux, ouvrir sur la fin perd la moitié des gens dès la 1ʳᵉ seconde ; observation à retester. ➕ 08/12 : ledje.mp4 (8 Go, Aboubakr) téléchargé avant expiration. ➕ 15/12 : la vidéo du 11/12 au soir n'est plus au Drive, probablement des rushes de la série (non vérifié). ➕ § 12 (19/12) : nouvelle méthode de montage de la série — un premier jet avec toutes les bonnes prises numérotées à l'écran, Basekou choisit en le regardant (un aller-retour) ; tri des plans d'insertion ; audit des rushes du 11/12 et consignes de tournage ; rushes 17/12 et 18/12 sur PC + disque D:. ➕ 19/12 : écart, la vidéo du 11/12 est toujours au Drive (non supprimée). ➕ 19/12 : la vidéo du 11/12 est bien au Drive, Basekou doit la regarder."
---

# Le système rushes → pièces — proposition

**Ici : comment on fabrique des pièces répétables à partir des rushes déjà tournés et des
prochains, sans montage à la main.** La chaîne (7 maillons, 2 points de validation, 3 limites) est
dans [`chaine-contenu.md`](chaine-contenu.md) ; les fichiers et leur nommage dans
[`contenu-drive.md`](contenu-drive.md) ; ce qu'on dit et pourquoi dans
[`../03_marche/grille-contenu.md`](../03_marche/grille-contenu.md). Cette fiche ne répète rien de
tout ça : elle dit **comment un rush devient une pièce**, et ce qu'il faut décider pour que ça tourne.

> **En une phrase** : une pièce = un **gabarit de format** appliqué à une **recette** qui pioche dans
> des **rushes indexés**. La recette est un fichier texte ; un script la rend ; Basekou valide la
> recette avant le rendu et la pièce avant la publication. Changer un paramètre de la recette et
> re-rendre donne une variante comparable — c'est ce qui permet d'apprendre.

## 1. Ce que le cerveau impose déjà — et ce que ça fait au système

Rien de nouveau dans ce tableau : chaque ligne cite sa source. Il est là pour qu'on voie d'un coup
d'œil **pourquoi le système a la forme qu'il a**.

| Règle (source) | Conséquence pour le système |
|---|---|
| **Deux points de validation** : rien ne se génère sans Basekou, rien ne part sans lui *(chaine-contenu.md)* | La recette porte un `statut` que seul Basekou fait avancer : `brouillon → valide-production → rendu → valide-publication`. Le rendu porte un **filigrane TEST** tant que le dernier statut n'est pas écrit. |
| **Limite n° 1** : une session ne voit ni le disque ni les médias Higgsfield *(chaine-contenu.md)* | Les scripts tournent **sur la machine de Basekou**, là où sont les rushes. Une session écrit des recettes à partir de **l'index** (texte), pas des vidéos. |
| **Limite n° 2** : pas de son synthétique disponible ; **le son est à refaire** *(pilote du 08/09)* | Le fonds règle le problème par construction : **les rushes portent du son réel**. Le gabarit par défaut garde le son des rushes ; la voix off de Basekou se mixe par-dessus. |
| **Limite n° 3** : la voix off de Basekou n'existe pas encore ; texte à l'écran en repli *(chaine-contenu.md)* | Le texte à l'écran est un paramètre de chaque plan de la recette. La voix off est un fichier de `02_voix/` que la recette référence — dès qu'il existe. |
| **Matière source ≠ image publiée** : les 79 rushes, visage de Basekou compris, sont exploitables comme matière ; **une personne réelle qui n'est pas lui : cas par cas, sur décision de Basekou** *(précisé le 2026-11-10, § 7 n° 5)* | L'index tague `personnes` (aucune · mains · basekou · tiers). **Un rush tagué `tiers` ne peut pas sortir** tant que l'arbitrage n° 5 n'est pas rendu — il se dérushe et se tague quand même. |
| **L'oral public est une communication durable**, même régime qu'une étiquette ; personne n'a relu le live *(decisions-log 2026-10-02)* | Tout rush où quelqu'un parle du produit est tagué `oral: oui` → **transcription puis `relecture.py`** avant tout clip (étape 4). Le script pointe les timecodes ; Basekou décide. |
| **Le produit est filmé pour de vrai, le reste passe à l'IA** *(grille-contenu.md, 2026-08-20)* ; les visuels IA de bouteille ne valaient que **jusqu'au lot étiqueté** *(decisions-log 2026-09-11)*, qui existe depuis le 29-30/09 | Les plans de bouteille viennent des rushes. ⚠️ **Le fonds s'arrête au 22/09, soit AVANT le premier lot étiqueté du 29/09** : une bouteille filmée avant cette date porte probablement une étiquette de test ou aucune — **à vérifier au dérushage** (arbitrage n° 8). |
| **Sept formats**, dont cinq se nourrissent du réel et deux de la génération *(grille-contenu.md)* | Le système couvre **le geste · la voix off · le produit en situation · le terrain · la sensation**. Pour **l'évidence** et **le détournement de pub**, il ne fournit que **la chute** : le plan produit réel qui conclut. *(Le script de rendu accepte n'importe quel fichier vidéo comme « plan », un clip généré déposé dans `03_generes/` compris — la chaîne est agnostique à la source.)* |
| **La cadence vient des formats IA ; le réel est le socle de crédibilité** *(grille-contenu.md)* | Ce système ne vise pas 20 pièces par semaine. Il vise **des pièces vraies, répétables, qui tiennent la promesse « abonne-toi, on montre comment on produit »** *(decisions-log 2026-10-14)*. |
| **Variantes comparables : un seul paramètre change** *(grille-contenu.md, pilote du 08/09)* | Une variante = une copie de la recette avec `variable_testee` renseignée et `reference` qui pointe la pièce d'origine. |
| **Plancher hebdomadaire des quatre niveaux** *(grille-contenu.md, 2026-08-24)* | Chaque recette porte `niveau`. Le contrôle est une lecture des recettes de la semaine, pas un outil. |
| **Les hooks parlent uniquement au consommateur** *(grille-contenu.md)* | Le champ `hook` de la recette est relu avec cette règle ; `draft-content` et `brand-review` s'appliquent au texte comme à n'importe quel contenu. |
| **L'ID, pas le chemin** ; `_TEST` est le régime de toute la chaîne ; Notion = statuts, Drive = fichiers, dépôt = règles *(contenu-drive.md)* | L'index référence un `drive_id` par rush dès qu'il est déposé. Les rendus suivent le nommage `descriptif-AAAA-MM-JJ_SUFFIXE`. Le statut de la **pièce** reste dans Notion ; le statut de la **recette** n'est que son reflet local. |
| **Filmer plus qu'on ne publie** ; un lot embouteillé ne se refilme pas *(grille-contenu.md)* | Le fonds ne contient **ni la production du 29/09, ni l'événement du 11/10, ni le salon du 17/10** *(contenu-drive.md)*. Le système ne les invente pas : la règle de tournage est la seule réponse, et elle est au n° 6 de la liste « ce que Basekou seul peut fournir ». |

## 2. Les trois objets

### 2.1 Le rush indexé — `rushes-index.csv`

Un rush n'existe pour le système que s'il a une ligne dans l'index. Le script `derush.py` crée la
ligne et remplit les colonnes **techniques** ; les colonnes de **tag** sont remplies **par la session
Claude Code**, qui regarde la planche-contact et lit la transcription de chaque rush (produites par
le même script), puis écrit ce qu'il contient et à quoi il peut servir. **Basekou ne remplit rien :
il corrige.** Les tags **survivent à chaque relance du script**. *(Règle posée par Basekou le 21/10 :
« l'outil doit être autonome là-dessus, lire les vidéos et comprendre le contenu ».)*

| Colonne | Remplie par | Valeurs |
|---|---|---|
| `id` | script | `R-0001`… dans l'ordre des dates de tournage — stable une fois attribué |
| `fichier` `date` `duree_s` `resolution` `fps` `orientation` `taille_mo` `son_piste` | script | lus dans le fichier (ffprobe) |
| `gisement` | session | `miellerie-st-jerome` · `tests-dosage` · `packs-eau` · `production` · `terrain` · `autre` |
| `lieu` | session | libre |
| `sujet` | session | un sujet de la grille (« la dose », « le miel jamais chauffé », « un lot de production »…) |
| `formats` | session | formats candidats, séparés par `;` : `geste` · `voix-off` · `situation` · `terrain` · `sensation` |
| `niveau` | session | `1` produit · `2` expérience · `3` marque · `4` univers |
| `personnes` | session | `aucune` · `mains` · `basekou` · `tiers` · `basekou+tiers` |
| `son` | session | `utile` · `ambiance` · `bruit` · `muet` |
| `oral` | session | `oui` / `non` — quelqu'un parle du produit |
| `etat` | session | `non-visionne` *(défaut)* · `visionne` · `derushe` · `utilise` · `ecarte` |
| `timecodes_utiles` | session | `00:12-00:19 pesée ; 01:40-01:46 versement` |
| `notes` `drive_id` | session · Basekou | libre · l'ID Drive une fois déposé |

**Pourquoi un CSV et pas Notion** : c'est le seul format qu'un script lit, qu'un tableur ouvre et
qu'un dépôt versionne. Notion garde le statut des **pièces** (cf. frontière dans `contenu-drive.md`) ;
l'index décrit des **rushes**, qui n'y ont jamais eu leur place.

**Comment la session « voit » un rush** : `derush.py` produit, pour chaque rush, une
**planche-contact** (une image toutes les 5 s, timecode incrusté) et une **transcription** `.srt`
de ce qui est dit (whisper, en local). C'est ce que la session lit — pas la vidéo. Une session sur
le PC de Basekou les lit directement ; une session distante les lit si elles sont déposées au Drive
(79 planches légères, pas 17 Go). Les proxies 720p et les vignettes restent en option.

### 2.2 La recette — un fichier YAML par pièce

Gabarit : [`../05_systeme/templates/template-recette-piece.yaml`](../05_systeme/templates/template-recette-piece.yaml).
Elle tient en trois blocs :

1. **Le brief** — `format`, `niveau`, `sujet`, `intention`, `hook`, `legende`, `canal`, `statut`,
   `valide_par`, et pour une variante `variable_testee` + `reference`.
2. **Les plans** — pour chacun : le rush, `in`/`out`, le `cadrage` (un 16:9 recadré en 9:16 : gauche,
   centre, droite ou une fraction), la `vitesse`, le `texte` à l'écran et sa position, `son` gardé ou coupé.
3. **Le son** — `rushes` (le réel), `fichier` (la voix off de Basekou mixée au-dessus des rushes
   atténués) ou `silence`.

Ce que la recette **n'est pas** : un script de voix off (il vit dans `02_voix/` avec l'audio), une
image générée (elle vit dans `03_generes/`), un statut Notion (elle le reflète, elle ne le remplace pas).

### 2.3 Le gabarit de format — ce que chaque format attend de la recette

Un gabarit n'est pas du code : c'est **la structure que la recette suit pour un format donné**, tirée
de la définition du format dans la grille. Il est écrit ici une fois ; chaque recette l'applique.

| Format | Plans | Durée | Son | Texte à l'écran | Niveau dominant | Ce qu'il faut dans l'index |
|---|---|---|---|---|---|---|
| **Le geste** | 3 à 5 plans fixes de 2 à 5 s, dans l'ordre du travail | 12 à 25 s | les rushes, gardé | hook sur le plan 1, **chute sur le dernier** ; rien au milieu | 1, parfois 3 | `formats` contient `geste`, `son` ≠ `bruit` |
| **La voix off** | les mêmes plans que le geste, souvent un ou deux de plus | 30 à 60 s, **une idée** | `fichier` (sa voix) sur rushes à 0,25 | facultatif — repli si la voix manque | 3 | idem + un fichier de `02_voix/` |
| **Le produit en situation** | 1 plan, 5 à 10 s, bouteille réelle dans un vrai contexte | 5 à 10 s | les rushes | hook seulement | 1, 2 | `gisement` ≥ 29/09 *(arbitrage n° 8)* |
| **Le terrain** | 2 à 6 plans, ce qui se passe dehors | 15 à 30 s | les rushes, **le son est la pièce** | hook, parfois une légende de lieu | 3 | `personnes` — ⚠️ `tiers` : cas par cas, décision de Basekou (§ 7 n° 5) |
| **La sensation** | 1 à 3 plans macro ; une des trois entrées (matière · manque · relâchement), ou les trois enchaînées | 6 à 15 s | les rushes, **indispensable** | aucun, ou la chute seule | 2 | `son: utile` ; ⚠️ « le manque » : on montre un contexte, jamais un effet |
| **L'évidence** / **le détournement de pub** | plans générés (hors système) + **1 plan réel de chute** | — | — | la liste / le pastiche en texte ou voix | 1, 4 | un plan de bouteille réelle, propre, 3 à 5 s |
| **L'écrit** | hors système (carrousel, texte) | — | — | — | 4 | — |

Deux règles transversales, reprises de la grille : **la chute est toujours à la fin**, et **le texte
n'est jamais généré** — il est écrit, relu (`brand-review`), puis posé.

## 3. Les six étapes — qui, quoi, avec quel outil

| # | Étape | Qui | Outil | Sortie | Maillon(s) |
|---|---|---|---|---|---|
| 0 | **Sauvegarder** | Basekou | copie du disque | `01_plans-reels/` au Drive pro — originaux ou proxies *(arbitrage n° 1)* | — |
| 1 | **Dérusher** | script, puis **la session** (Basekou corrige) | `derush.py` | `rushes-index.csv` + planches + transcriptions ; la session lit les planches et écrit les tags ; **les 4 clips longs compris** | — |
| 2 | **Choisir et écrire** | une session propose, Basekou valide | l'index + `draft-content` | une recette `brouillon`, puis `valide-production` *(point de validation 1)* | 1 · 2 · 3 |
| 3 | **Rendre** | script, sur la machine de Basekou | `rendu.py` | un `.mp4` filigrané TEST dans `04_montages/` ; les variantes à côté | 4 · 5 |
| 4 | **Relire** | script, puis Basekou | `relecture.py` sur le transcript de la pièce + `brand-review` sur hook et légende + **le filtre en 5 points** de la grille | `valide-publication` *(point de validation 2)* ou `ecarte` | 6 |
| 5 | **Publier et mesurer** | Basekou | `rendu.py` (sans filigrane) · Notion · `performance-report` | `05_publies/` ; les rushes passent `etat: utilise` ; ce qui a marché remonte dans le gabarit | 7 |

**La boucle d'apprentissage** suit celle de l'asset-log, à deux niveaux : ce qu'une pièce apprend
s'écrit dans **sa recette** (`notes`) ; ce qui se confirme sur deux ou trois pièces d'un même format
remonte dans **le gabarit** (§ 2.3), ici. Rien ne remonte plus haut sans Basekou.

## 4. Où ça tourne — et pourquoi pas dans Higgsfield

Le pilote a monté dans le studio Higgsfield « parce que c'est le seul endroit qui voit à la fois
ffmpeg et les médias » *(chaine-contenu.md)*. **C'était vrai pour des plans générés ; c'est faux pour
des rushes** : ils sont sur `D:\LEDJE`, pas chez Higgsfield, et 17 Go ne s'y téléversent pas.

| Option | Ce que ça demande | Verdict proposé |
|---|---|---|
| **A — la machine de Basekou** : Python + ffmpeg, les trois scripts du dépôt, Claude Code en local pour écrire les recettes avec le disque sous la main | une installation d'une heure (cf. `tools/contenu/README.md`) | ✅ **Recommandé** — c'est le seul endroit où les rushes, les scripts et le jugement sont ensemble |
| **B — le studio Higgsfield** : téléverser des proxies, monter là-bas | le transfert des proxies à chaque lot ; le retour vers le Drive reste manuel *(limite n° 1)* | ⚠️ Possible pour une pièce isolée, pas pour un système |
| **C — CapCut à la main** | rien à installer | ⛔ Hors mission : c'est précisément ce qu'on remplace |

## 5. Le premier lot proposé — hypothèse, à confirmer au dérushage

⚠️ **Aucune session n'a vu un seul de ces rushes.** Ce qui suit est déduit des trois gisements
nommés le 16/10 et de la grille ; le dérushage confirmera ou corrigera.

| Priorité | Matière | Format(s) | Niveau · sujet | Pourquoi d'abord | Point de vigilance |
|---|---|---|---|---|---|
| **0** | **Les 4 clips longs jamais visionnés** | — | — | On ne sait pas ce qu'ils contiennent ; un clip long est souvent une production ou un live, donc le plus riche | S'ils portent de l'oral : transcription + relecture avant tout |
| **1** | **Les tests de dosage** | le geste · la voix off | 1 · « la dose » ; 3 · « pourquoi on ne met rien d'autre » | Le geste le moins coûteux, le plus lisible, et il tient la promesse « on montre comment on produit » | ⚠️ **La dose a changé depuis** (15 mL, assemblage 25/75 tilleul-montagne — `production-artisanale.md`) : **aucun chiffre de dose à l'écran** tiré d'un rush ancien ; aucun chiffre de sucre |
| **2** | **La miellerie de Saint Jérôme** | le terrain · la voix off | 3 · « le miel français », « pourquoi le local », « le miel jamais chauffé » | Le seul gisement qui montre **d'où vient le miel** — la preuve que le site et le flyer affirment sans image | ⛔ **Des tiers sont probables** (l'apiculteur, le lieu) → arbitrage n° 5 avant toute sortie ; « 40 min de Lyon » n'est pas vérifié au dépôt, ne pas l'écrire |
| **3** | **Les packs d'eau** | le geste · la sensation (matière) | 1 · « eau et miel, rien d'autre », « pourquoi le plastique » | Répond à la question n° 1 du spectateur — ce qu'il y a dedans — avec l'ingrédient le plus simple | Ne pas nommer la marque d'eau *(aucune marque dans le contenu)* |

Chaque pièce du lot se décline en **une variante** (même plans, autre hook) pour que le premier lot
apprenne quelque chose — sinon c'est du volume, pas un test *(grille-contenu.md)*.

### Exemple de recette, pour fixer les idées *(les timecodes et les textes sont à remplacer)*

```yaml
piece:
  id: P-2026-10-25-001
  titre: "la dose, filmée"
  format: le-geste
  niveau: 1
  sujet: "la dose"
  intention: "on voit combien de miel entre dans une bouteille, sans chiffre"
  statut: brouillon
  hook: "Tout ce qu'il y a dans une bouteille."
  rushes_utilises: [R-0041, R-0042, R-0043]
rushes_dir: "D:/LEDJE"
sortie: { fichier: "la-dose-filmee-2026-10-25_TEST.mp4", ratio: "9:16", fps: 30 }
audio: { source: rushes, fondu: 0.2 }
plans:
  - { rush: "2026-09-20/IMG_0041.MP4", in: "00:00:12", out: "00:00:15.5", cadrage: centre, texte: "Tout ce qu'il y a dans une bouteille.", texte_position: haut }
  - { rush: "2026-09-20/IMG_0042.MP4", in: "00:01:40", out: "00:01:44", cadrage: droite }
  - { rush: "2026-09-20/IMG_0043.MP4", in: "00:00:03", out: "00:00:07", texte: "lédjé — de l'eau, du miel.", texte_position: bas }
```

## 6. Ce que Basekou seul peut fournir

1. **Le disque** — ou sa copie au Drive, et l'index déjà posé dessus (à verser dans `rushes-index.csv`).
2. **Ses corrections sur les tags** écrits par la session — pas le visionnage ni le tri, qui sont à elle.
3. **Sa voix** — les fichiers de `02_voix/`, sans lesquels le format « voix off » reste du texte à l'écran.
4. **Les 2 ou 3 vidéos de référence dont le son lui plaît**, demandées depuis le 08/09 et jamais déposées — en fichiers.
5. **Les verdicts** : `valide-production`, `valide-publication`, `ecarte`. Aucune session ne les écrit.
6. **Le tournage des prochains moments** — la règle « filmer plus qu'on ne publie » est la seule réponse au trou du fonds après le 22/09.

## 7. Les arbitrages qui reviennent à Basekou

| # | Question | Proposition de la session |
|---|---|---|
| 1 | **Où vit la copie de sûreté** du disque local et unique *(réserve du 17/10)* ? | ✅ **Rendu le 21/10** : le dossier « ledje Rush Bureau » sur le PC porte ce qui est à exploiter, le disque garde le reste. *(Le Drive n'est plus requis pour travailler ; il reste utile pour qu'une session distante lise les planches.)* |
| 2 | **Où tourne le rendu** ? | ✅ **Rendu le 21/10** : option A, son PC, où Claude Code est déjà installé. |
| 3 | **L'index est-il versionné au dépôt** ? | Oui : `docs/04_operations/rushes-index.csv`, recopié à chaque dérushage. C'est le seul moyen pour une session d'écrire une recette sans voir le disque. |
| 4 | **Les plans réels reçoivent-ils des IDs de shot** *(question ouverte de contenu-drive.md)* ? | Non. Les rushes ont leurs `R-xxxx` et leurs tags ; le shot-book reste l'outil de la production générée. Une recette relie les deux quand une pièce mélange les sources. |
| 5 | **Une personne réelle qui n'est pas lui, filmée** : floutage, accord écrit, exclusion ? | ✅ **Rendu le 21/10 (oral)** : cacher les visages autant que possible ; repli b-roll ou motion. Un rush `tiers` sort si le visage n'est pas identifiable. |
| 6 | **Relecture de l'oral avant publication** : règle systématique ou cas par cas *(ouvert depuis le 02/10)* ? | ✅ **Rendu le 21/10** : la conformité se traite **au cas par cas** — pour chaque élément qui frôle, on adapte et on propose une formulation qui tient. `relecture.py` sert à trouver les passages, pas à trancher. |
| 7 | **Où vivent les recettes** ? | Au Drive, dans `04_montages/` à côté du rendu, nommées comme lui. *(Variante : au dépôt, une PR par lot — la revue de PR serait alors le point de validation 1. Plus traçable, plus lourd.)* |
| 8 | **La bouteille dans les rushes d'avant le 29/09** : étiquette finale ou non ? | À vérifier au dérushage. Si non : le format « produit en situation » attend des rushes postérieurs, et les rushes anciens servent les formats où la bouteille n'est pas le sujet. |
| 9 | **L'outil de transcription** de l'oral ? | Whisper en local (gratuit, hors ligne, sort un `.srt`). N'importe quel autre outil qui sort un `.srt` convient. |
| 10 | **TikTok ≠ Instagram** *(énoncé le 21/10)* : face cam et avancée du projet d'un côté, carrousels et produit de l'autre — la grille du 20/08 ne le fait pas. | Chantier à mener avec Basekou après les deux premières pièces. Les gabarits du § 2.3 se dédoubleront par plateforme. |

**Précision de Basekou, 2026-11-10, sur le n° 5 (rush `tiers`)** : *« c'est du cas par cas »*. Il n'y a donc pas de règle générale qui autorise ou bloque : **chaque rush où apparaît une personne réelle qui n'est pas lui se décide un par un, par Basekou.** La consigne du 21/10 (cacher les visages autant que possible, repli b-roll ou motion) reste le point de départ de chaque décision. Une session prépare la recette et pose la question ; elle ne décide pas.

**Vérifié le 2026-11-10 : ce tableau porte DIX arbitrages**, pas neuf. Le « neuf » écrit ailleurs datait d'avant l'ajout du n° 10.

## 8. Ce qui est livré dans la PR du 2026-10-21

- [`tools/contenu/derush.py`](../../tools/contenu/derush.py) — l'index, les proxies, les vignettes.
- [`tools/contenu/rendu.py`](../../tools/contenu/rendu.py) — la recette → le `.mp4`, filigrane TEST, refus d'un plan hors durée.
- [`tools/contenu/relecture.py`](../../tools/contenu/relecture.py) + [`lexique-interdit.txt`](../../tools/contenu/lexique-interdit.txt) — l'oral relu contre le cerveau, règle par règle.
- [`tools/contenu/README.md`](../../tools/contenu/README.md) — l'installation et l'usage.
- [`../05_systeme/templates/template-recette-piece.yaml`](../05_systeme/templates/template-recette-piece.yaml) — le gabarit de recette.
- Cette fiche, et les renvois depuis `chaine-contenu.md`, `contenu-drive.md`, le `CLAUDE.md` racine.
- [`../../tools/contenu/seances/2026-10-21-seance-01-derushage.md`](../../tools/contenu/seances/2026-10-21-seance-01-derushage.md) — la mission de la première séance sur le PC de Basekou *(ajoutée le 21/10 au soir)*.

✅ **Testé le 2026-10-21 sur trois rushes synthétiques** (détail dans le README des outils).
⛔ **Pas testé sur les vrais rushes 4K/60** : c'est le premier geste à faire sur la machine de Basekou.

## 10. Ce qui tourne réellement depuis le 22/10 *(état au 2026-10-29)*

La proposition ci-dessus a été mise à l'épreuve sur le PC de Basekou du 22 au 29/10. Ce qui en est sorti,
pour le système (les choix faits vidéo par vidéo restent dans la discussion de montage, règle du 27/10) :

- **Le montage passe par CapCut, plus par `rendu.py`.** La session fabrique ou met à jour un projet CapCut ;
  Basekou le reprend à la main ; ce qui est jugé, c'est la vidéo exportée de CapCut. Un seul projet par
  storyboard, mis à jour sur place.
- **Les outils de cette chaîne sont versionnés** dans [`tools/contenu/pc/`](../../tools/contenu/pc/README.md)
  (copie au 29/10 ; ils tournent depuis `Ledje rush bureau\_outils\` sur le PC).
- **La transcription** (arbitrage n° 9) : faster-whisper large-v3, choisi au banc d'essai du 25/10 sur de vrais rushes.
- **Les exports** vont dans `Ledje rush bureau\Export\`, une version par pièce.
- **Où on en est** : deux pièces exportées et en relecture chez Basekou (S-08, 12 s ; S-13), d'autres
  storyboardées (S-02, S-24). Aucune n'est validée pour publication ; rien n'est publié.

## 9. Ce que ce système n'est pas

- **Pas un outil web ni une app** — trois scripts et des fichiers texte, dans la ligne de « tout reste
  dans des fichiers compilés par Claude Code » *(CLAUDE.md)*.
- **Pas le système visuel** — il ne génère rien ; il prend ce que `03_generes/` lui donne.
- **Pas un nouveau lieu de statut** — Notion garde les statuts des pièces, le Drive les fichiers, le dépôt les règles.
- **Pas une cadence** — il produit des pièces vraies ; le volume, s'il vient, vient d'ailleurs.

## 11. Le test d'accroches — premier test mesuré *(S-09, relevé le 09/11 ; consigné le 13/11)*

**La méthode** *(demandée par Basekou le 02/11 : « il faut continuer pareil pour les autres vidéos »)* : sa version reste la référence ; à côté, 2 ou 3 versions où **seule l'ouverture change**, avec des angles vraiment différents dès la première image. Même légende, même heure (18 h 30), une version par jour, sur TikTok. On compare après 48 h dans TikTok Studio.

| Version | Ouverture | Temps moyen | Vue en entier | Reste à 1 s / 3 s |
|---|---|---|---|---|
| Référence (05/11) | la cuillère, sans texte | 5,7 s | 8,8 % | 75 % / 44 % |
| A (06/11) | la liste qui se barre | 5,6 s | 8,7 % | 73 % / 45 % |
| B (07/11) | la fin d'abord (bouteille + « De l'eau. Du miel. C'est tout. ») | 2,9 s | 3,8 % | **47 %** / 16 % |
| **C (08/11)** | **sa voix : « Ma boisson, c'est deux ingrédients. Regarde. »** | **7,2 s** | **14,6 %** | **78 % / 54 %** |

- **L'ouverture à la voix garde le mieux, à chaque seconde.** **Ouvrir sur la fin fait partir la moitié des gens dès la première seconde.** La liste barrée ne change rien.
- 📌 **On compare sur la rétention et le temps moyen, pas sur les vues** : les vues dépendent du temps passé en ligne et du jour.
- ⚠️ **Une vidéo, un jour par version, quelques centaines de vues : ce sont des observations, pas une règle.** La voix en ouverture est **la piste à retester**, sur S-13 (accroche A : sa voix qui hésite, tirée du rush ; accroche B : un geste). Prévu les 13 et 14/11, **pas parti** (rien publié la semaine du 10/11).
- Le relevé détaillé et le suivi vivent sur le PC : `_montages\resultats-S-09-accroches_2026-11-09.md` et `_montages\suivi-accroches-tiktok.csv`.

### 11.1 Le deuxième tour, lancé le 13/11

- **S-13 (référence) est programmée sur TikTok le 13/11 à 18 h 30**, avec son « oui ».
- **Huit projets CapCut d'accroche sont fabriqués le 13/11 (S-13, S-10, S-02, S-14), ouverts dans CapCut et exportés** — deux par vidéo. Pour chacun, seule l'ouverture change, et le reste est sa version retouchée, copiée telle quelle (outil `tools/contenu/pc/accroche_projet.py`) :

| Vidéo | Accroche A | Accroche B |
|---|---|---|
| S-13 | sa voix qui hésite : « Je ne sais même pas si je dois l'ouvrir tout de suite. » (rush IMG_5675, 2,3-5,2 s) | le geste : la première étiquette posée, « La première, montre. » |
| S-10 | sa voix de S-09 : « Ma boisson, c'est deux ingrédients. Regarde. » sur l'étiquette | le filet de miel au ralenti (plan de S-09), avec le début du beat |
| S-02 | « C'est pas normal. » mis devant | on retire « Bon les gars, dégustation à l'aveugle » : la vidéo commence sur « Je me bouche les oreilles » |
| S-14 | « Ça fait huit heures que je suis sur le projet. » mis devant | « Je peux pas faire une phrase intéressante, là. » mis devant |

- ⚠️ **S-10 B a changé en route** : l'angle prévu était « lui qui boit, plan du 17/09 », mais ce rush est un **test de fermentation** (pH, « odeur de fermentation »). Il est écarté pour cette raison, et remplacé par le filet de miel.
- **Exportés et contrôlés le 13/11** : les huit sont dans `Export\` (1080×1920), les cinq premières secondes vérifiées sur planches (texte, sous-titres, son). Contrôle consigné sur le PC : `_montages\accroches-2026-11-13\controle-exports.md`. Ce contrôle n'est pas un « oui » de Basekou.
- ⚠️ **Piège rencontré (CapCut 9.8)** : un projet copié **ne s'ouvre pas, sans message d'erreur**, si l'`id` de son `draft_content.json` diffère du `main_timeline_id` de `Timelines/project.json`. La première version de l'outil changeait cet `id` ; corrigé le 13/11, avant l'export. **Vérifier qu'un projet fabriqué s'ouvre dans CapCut avant de l'annoncer comme fait.**
- **Verdict de Basekou sur les exports (13/11)** : **S-13 A et B, S-14 A et B : « elles sont bien ».** **S-02 A et B : écartées** — A, « un bruit trop fort au début » (mesuré : un craquement sur la 1ʳᵉ image, son coupé net, crête à −1 dB) ; B, « pas impactante ».
- **S-02, nouvelle piste demandée par Basekou** : des ouvertures tirées de **rushes qui n'ont rien à voir** avec la vidéo. Deux faites le 13/11, exportées et contrôlées, **en attente de son avis** :
  - **C — « Là, c'est la caverne d'Ali Baba. »** (IMG_5644, 628,45-630,85 s) : chez l'apiculteur, devant la chambre froide pleine de fûts. Il entre dans le cadre à 1,5 s ; la première demi-seconde est calme.
  - **D — « Donc ça va finir à la poubelle. »** (20261024_180210, 16,95-19,78 s) : face caméra, verre en main (test gingembre, personne d'autre dans le cadre).
  - Le disque D: n'était pas branché : les rushes qui n'y sont que là (les abeilles, « J'ai peur, t'approches pas trop ») n'ont pas pu être essayés.
- 📌 **Observation (un seul cas, pas une règle)** : un extrait coupé net peut craquer sur sa première image. `extraire.py` pose désormais un fondu de 50 ms au début et 80 ms à la fin de chaque extrait.
- **Verdict de Basekou (13/11) : S-02 C et D écartées, S-10 B (le filet) aussi.** Ses mots : l'esprit est le bon, « la phrase fait réagir », mais **« ça manque de lien avec la continuité de la vidéo, c'est sorti de nulle part, donc on ne comprend pas »**. Le filet de S-10 B : « pas pertinent ».
- 📌 **Ce que ça apprend (deux essais, pas encore une règle)** : une ouverture tirée d'un autre rush doit **faire réagir ET être expliquée par les secondes qui suivent** — la vidéo répond tout de suite à la question que l'ouverture pose. Une phrase forte sans ce lien ne marche pas. Le choix de C et D ne vérifiait que trois choses (lui seul à l'image, rush présent sur le PC, phrase frappante), pas le lien.
- **Reste à faire** : nouvelles ouvertures pour S-02 et S-10 B selon ce critère ; son « oui » et les créneaux pour S-13, S-14 et S-10 A. On publie la référence, puis A, puis B, trois jours de suite à 18 h 30, une vidéo à la fois.

### 📥 Descendu de la file ÉTAT le 08/12 (recopié tel quel, règle du 30/11)

- *(File ÉTAT, Routine 07/12, source Zoho)* `[figé 07/12]` 📦 **`ledje.mp4`, 8 Go, reçu par SwissTransfer sur `basekou@ledje.fr` le 05/12 à 23h05, envoyé depuis `aboubacarsoukouna17@gmail.com`. LE LIEN EXPIRE LE 09/12 À 00h00.** ⚠️ Lu d'abord seul : ce qui est vérifié est l'adresse de l'expéditeur, le nom du fichier, la taille et la date d'expiration. **Le dossier ne porte aucune adresse mail d'Aboubakr**, donc le rapprochement se fait par le prénom et par le nom du fichier : **à confirmer par Basekou**. Aucune autre copie connue au dossier. ⇒ `contenu-rushes.md`
- ✅ **08/12 — `ledje.mp4` téléchargé par Basekou ; c'est bien Aboubakr qui l'a envoyé.** Emplacement de rangement non précisé.
- ✅ **14/12 — `Ledje.mp4` de Brian (364 Mo, SwissTransfer du 13/12) : téléchargé par Basekou** avant l'expiration du 16/12. Emplacement de rangement non précisé.
- ✅ **14/12 — Rangement des fichiers lourds (`ledje.mp4` d'Aboubakr, `Ledje.mp4` de Brian) : dossier « rush » du PC, avec une copie sur le disque dur externe** (Basekou).

### 15/12 — Réponse de Basekou

- 🎬 **15/12 — La vidéo `20261211_190205.mp4` (3,28 Go, déposée au Drive « Lédjé contenu » le 12/12 à 14h20) n'est plus dans le Drive.** Selon Basekou, sans certitude : « c'étaient des rushes de la série, je pense ». Contenu non vérifié.

### 📥 Descendu de la file ÉTAT le 19/12 (recopié tel quel, règle du 30/11)

- *(File ÉTAT, Routine 16/12 (Drive))* `[figé 16/12]` 🎬 **Écart signalé, non résolu : `20261211_190205.mp4` (3,28 Go) est TOUJOURS au Drive**, `trashed: false`, vérifié QUATRE fois, dont une par son identifiant de fichier, la quatrième le 19/12, **alors que le journal du 15/12 écrit qu'elle « n'est plus dans le Drive »**. Ou le fichier a été remis, ou le constat du 15/12 portait sur un autre fichier. ⇒ `contenu-rushes.md`

### 19/12 — Réponses de Basekou au digest

- 🎬 **19/12 — La vidéo `20261211_190205.mp4` est toujours au Drive** (compte `basekou.diaby.pro`, non supprimée, inchangée depuis le 12/12, vérifiée en séance). Le constat du 15/12 était faux pour ce fichier. Basekou doit la regarder.
## 12. Montage de la série : la méthode du 19/12 *(décidée par Basekou)*

**Pourquoi** : sur l'épisode 1 v4 (tournage du 11/12, 16/12), Basekou relève des mots coupés au
milieu, des coupes mal calées, des « euh » restés, et des insertions qui reprennent toujours les
mêmes passages. Il corrige trop, faute de structure : « il faut qu'on structure aussi tout ça ».
Retours consignés dans `_montages\regles-montage.json` (PC), le 19/12.

- `[figé 19/12]` **Un premier jet, puis le choix de Basekou : un seul aller-retour.** Le premier jet
  retire du rush tout ce qui est inutile (blancs, passages ratés, moments entre deux prises) et garde
  **toutes les prises complètes**, chacune numérotée à l'écran (ex. « 3-B » = phrase 3, 2ᵉ prise).
  Coupes sur les silences, son et lumière réglés, insertions proposées dans la vidéo avec la mention
  « proposition ». Basekou regarde, dicte ses choix (« 3-B, 4-A… »), on monte la version presque
  finale. *Remplace le choix des prises sur papier : « j'ai aucun moyen de savoir c'est quoi les
  meilleures prises sans les voir ».*
- `[figé 19/12]` **Plans d'insertion** : produit ⇒ banque d'images libre si générique, IA si c'est la
  bouteille Lédjé (à partir de vraies photos, rien d'inventé) ; écrans ⇒ captures faites par Claude ;
  lui et sa vie ⇒ il filme une courte liste réutilisable (~10 plans) ; entre-deux ⇒ photos du
  téléphone, ou rester face caméra. La liste de 74 plans « à filmer » de `episodes.json` n'est pas
  tenue : « la plupart je vais pas les faire ».
- `[figé 19/12]` **Contrôles bloquants à ajouter** à `_outils/verifier_regles.py` avant livraison :
  mot coupé à une coupe interne, « euh », plan répété (lien avec la base Notion « Banque de plans »,
  colonne « Utilisé dans »). Aujourd'hui l'outil ne contrôle que le début et la fin : c'est pourquoi
  la v4 est passée à 0 ❌. **Pas encore fait.**
- **Exemple sur l'épisode 1 (19/12, avant la méthode du premier jet)** : un découpage écrit,
  `_montages\serie-0-1M\E1-2026-12-11\decoupage-E1_2026-12-19.html` (23 phrases, 18 plans uniques,
  8 questions à Basekou). Sert de matière au premier jet ; ses 8 questions restent ouvertes.
- **Audit des rushes du 11/12 (mesuré, rien écouté à l'oreille)** : 4K HEVC ~300 Mo/min ; son trop
  fort (−10 LUFS, crêtes +0,9 dBTP, saturé sur plus de la moitié des secondes) ; ~30 reprises en
  6 min 40, presque toutes sans silence avant (médiane 0,06 s) ; ~4,5 « euh »/min ; image nette mais
  visage ~0,8 diaph plus sombre que le fond ; regard souvent hors objectif.
  **Consignes proposées pour les prochains tournages** : 1 s de silence bouche fermée avant et après
  chaque phrase ; quand ça accroche, s'arrêter et reprendre toute la phrase ; baisser le gain du micro
  (crêtes sous −6 dB, test de 10 s) ; dire le numéro de prise ; tenir 2 s de regard caméra à la fin ;
  un fichier par partie ; filmer ses plans « toi » le jour même, en deux variantes.
- **Rushes du 17/12 (22 vidéos, ~27 Go, 76 min) et du 18/12 (8 vidéos)** : copiés du téléphone sur
  le PC (`_rushes-nouveaux\serie-tournage-2026-12-17` et `-18`) et sur `D:\LEDJE\_rushes-nouveaux\`,
  taille et durée vérifiées fichier par fichier le 19/12. Le 18/12 est transcrit ; le 17/12 l'était à
  12 sur 22 au moment de la passation (les 10 restantes tournaient). Basekou peut effacer ces vidéos
  du téléphone. **Reste à faire** : rattacher les prises du 17 et du 18/12 aux épisodes 7 à 17.
- `[déclaré 20/12]` **Tournage de la saison 1 terminé** (fait du 20/12 transmis par le fil COO le 22/12).

## 13. Règles de montage de la série *(décidées par Basekou du 21 au 30/12)*

- `[figé]` **Titre d'épisode** : « Épisode N : titre », police Alice, sans fondu ; pas de générique ni de cartons.
- `[figé]` **Sous-titres** en Bricolage Grotesque Bold, 1 à 4 mots.
- `[figé 27/12]` **Musique : Steady Motivation (pack Aswati) sur tous les épisodes**, très légère. Voix seules ou « halal beats », jamais d'instruments ; aucune piste sans licence connue. Plus de tic-tac.
- `[figé]` **Images d'insertion** : elles collent au mot dit ; pas de plan impersonnel. **Chercher d'abord dans ses propres vidéos avant l'IA** (29/12).
- `[figé 30/12]` **Vignettes** : une image à part, titre posé plus bas, yeux bien ouverts et bonne expression, trois visages au choix.
- `[figé 24/12]` **Énergie continue** : pas de « montagnes russes » entre deux prises.
- `[figé 30/12]` **L'histoire pose le problème avant de donner la réponse** (retour sur l'épisode 3) ; ne pas couper les phrases qui font le lien.
- `[figé 23/12]` **Quand il retouche un épisode dans CapCut, sa version fait foi.** Les marques visibles en magasin ne se floutent plus.
- `[constaté 25/12]` Épisodes 7 à 17 montés en première version, aucun validé.
- 💾 `[constaté 30/12]` 31,4 Go de fichiers de travail supprimés du PC avec son accord. Les rushes restent en double (PC et disque dur) ; le premier disque refuse les fichiers de plus de 4 Go. Un deuxième disque est prévu pour une copie de secours.
