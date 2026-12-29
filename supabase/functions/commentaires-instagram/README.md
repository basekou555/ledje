# Commentaires Instagram : relevé quotidien (essai à blanc)

Relève les commentaires du compte Instagram de Lédjé par l'accès officiel et les
range dans `commentaires_instagram`. **N'envoie rien.** Pas encore déployée.

## Tri validé par Basekou le 29/12/2026

| `categorie` | Quoi | Suite prévue |
|---|---|---|
| `interet` | question ou envie liée à la boisson, au projet | message |
| `reaction` | vraie réaction écrite | message |
| `encouragement` | « bravo », « trop fort » | message à partir du 2e commentaire |
| `emoji` | aucun mot (posé par la fonction) | rien |
| `a_signaler` | critique, dispute, religion, santé | rien d'automatique, signalé à Basekou |

Une personne ne reçoit le message qu'une seule fois. Hors `emoji`, le tri se fait
après le relevé, pas dans cette fonction. Un message tout fait qui contient des mots
passe donc par ce tri.

## Avant de déployer

1. Appliquer `supabase/migrations/20261229_commentaires_instagram.sql`.
2. Poser les secrets `INSTAGRAM_TOKEN` et `COMMENTAIRES_SECRET` dans le dashboard Supabase.
3. Déployer avec `verify_jwt: false` (l'accès est gardé par `COMMENTAIRES_SECRET`),
   puis planifier un appel par jour.

Permissions Instagram : `instagram_business_basic`, `instagram_business_manage_comments`.
Le jeton expire au bout de 60 jours s'il n'est pas renouvelé.

À vérifier au premier relevé : le pseudo est bien renvoyé, et les vidéos publiées en
collaboration par un autre compte apparaissent ou non.

## Banc d'essai

    node --experimental-strip-types supabase/functions/commentaires-instagram/banc-essai.mts
