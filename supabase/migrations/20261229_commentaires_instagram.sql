-- Commentaires laissés sur le compte Instagram de Lédjé (essai à blanc, 29/12/2026).
-- PAS ENCORE APPLIQUÉE : à appliquer avec l'accord de Basekou.
--
-- RLS active et AUCUNE policy : ni `anon` ni `authenticated` ne lisent cette
-- table. Seule la clé de service (fonction Edge) y accède.
create table if not exists public.commentaires_instagram (
  id text primary key,                 -- identifiant Instagram du commentaire
  media_id text not null,
  media_lien text,
  auteur text,                         -- pseudo public
  texte text not null default '',
  publie_le timestamptz,
  releve_le timestamptz not null default now(),
  -- 'emoji' est posé par la fonction ; le reste au moment du tri.
  categorie text check (categorie in
    ('interet', 'reaction', 'encouragement', 'emoji', 'a_signaler')),
  trie_le timestamptz
);

create index if not exists commentaires_instagram_auteur_idx
  on public.commentaires_instagram (auteur);

alter table public.commentaires_instagram enable row level security;
revoke all on public.commentaires_instagram from anon, authenticated;
