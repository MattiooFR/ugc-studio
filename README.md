# 64 prompts UGC gratuits pour Muse Video 2

[English](README.en.md) · **[Ouvrir Studio UGC](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#lang=fr)** · [Tout télécharger en texte](https://formation.la-minute-ia.fr/avatars-ugc/ressources/assets/studio-ugc-textes.zip)

Une voyageuse sort ses clés d’une poche. Une graphiste demande la dernière version d’un fichier. Un réparateur fait sonner une sonnette. Choisis une scène, regarde la prise, puis adapte les mots et le geste à ton produit.

<p align="center">
<a href="https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=01&amp;lang=fr"><img src="assets/stills/01.jpg" width="22%" alt="01 · La poche qu’on oublie"></a> <a href="https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=13&amp;lang=fr"><img src="assets/stills/13.jpg" width="22%" alt="13 · C’est la version finale ?"></a> <a href="https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=25&amp;lang=fr"><img src="assets/stills/25.jpg" width="22%" alt="25 · Le son de la sonnette"></a> <a href="https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=49&amp;lang=fr"><img src="assets/stills/49.jpg" width="22%" alt="49 · La capuche et les lunettes"></a>
</p>

Les 64 trames existent en français et en anglais. Chacune a une vidéo française de 10 secondes avec la voix native de Muse. Les fiches 01, 13, 17, 25 et 49 ont aussi une prise anglaise. Les 69 vidéos ont des sous-titres activables.

## Ta première scène

1. Ouvre [le sac de voyage](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=01&lang=fr) ou [le duo en studio](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=13&lang=fr).
2. Remplace les détails du produit, choisis une action et écris les mots à prononcer. Relis le décor et le son.
3. Clique sur **Copier le prompt**. La vidéo d’origine reste sous tes yeux pendant que tu écris.
4. Dans [Higgsfield](https://la-minute-ia.fr/go/higgsfield), choisis **Video → Muse Video 2.0 → References**. Colle ton prompt, choisis **9:16**, **10 secondes**, une seule sortie et vérifie le prix avant de générer.

Les prompts sont gratuits et tu peux les adapter à tes projets. Le rendu consomme des crédits. Les personnages sont fictifs. Présente les scènes comme des démos générées par IA. Garde les témoignages clients pour les personnes qui ont réellement utilisé ton produit.

**Un contrôle à essayer.** Écoute [la fiche 15](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=15&lang=fr) en lisant la réplique. Le personnage répète « je sais jamais où ». On a gardé la prise pour montrer pourquoi il faut écouter la phrase entière.

## Huit secteurs, huit scènes par secteur

| Fiches | Secteur | Premier exemple |
| --- | --- | --- |
| 01–08 | E-commerce | [La poche qu’on oublie](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=01&lang=fr) |
| 09–16 | Logiciels et SaaS | [Le devis du vendredi](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=09&lang=fr) |
| 17–24 | Cuisine et cafés | [Le cœur du cookie](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=17&lang=fr) |
| 25–32 | Commerces et artisans | [Le son de la sonnette](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=25&lang=fr) |
| 33–40 | Voyage et immobilier | [Derrière le rideau](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=33&lang=fr) |
| 41–48 | Cours et création | [Le micro dans le mauvais sens](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=41&lang=fr) |
| 49–56 | Mode et loisirs | [La capuche et les lunettes](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=49&lang=fr) |
| 57–64 | Services et entreprises | [Le bon échantillon](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=57&lang=fr) |

## Fichiers à garder

Chaque ligne contient la trame, le texte rempli, les contrôles et le lien vers sa scène.

- Français · [Markdown](fr/prompts.md) · [CSV](fr/prompts.csv)
- English · [Markdown](en/prompts.md) · [CSV](en/prompts.csv)
- [JSON](data/prompts.json) · [ZIP](https://formation.la-minute-ia.fr/avatars-ugc/ressources/assets/studio-ugc-textes.zip)

## Utiliser la bibliothèque hors ligne

Après téléchargement du dépôt, ouvre `index.html` avec ton navigateur. Les favoris restent sur ton appareil. Les modifications restent dans l’onglet. Utilise le bouton de téléchargement pour garder ton prompt personnalisé. Le partage d’une fiche renvoie à l’original.

Tu peux aussi assembler le texte dans un terminal avec Python 3.9 ou plus récent. Les commandes ne lancent aucune génération.

~~~sh
python3 tools/prompt.py --lang fr --list
python3 tools/prompt.py 13 --lang fr --fields
python3 tools/prompt.py 13 --set "DROITE=Oui, j’ai mis la nouvelle version sur le lien de mardi."
python3 tools/check.py
~~~

Les polices Bricolage Grotesque et Spline Sans Mono sont fournies avec leurs [licences](assets/fonts/).

[La Minute IA](https://la-minute-ia.fr/) · [Studio UGC](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#lang=fr)
