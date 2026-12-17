# 64 free UGC prompts for Muse Video 2

[Français](README.md) · **[Open UGC Studio](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#lang=en)** · [Download all prompt files](https://formation.la-minute-ia.fr/avatars-ugc/ressources/assets/studio-ugc-textes.zip)

A traveler pulls out her keys. A designer asks for the latest file. A bike mechanic rings a bell. Pick a scene, play the take, then adapt the line and the action to your product.

<p align="center">
<a href="https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=01&amp;lang=en"><img src="assets/stills/01.jpg" width="22%" alt="01 · The forgotten pocket"></a> <a href="https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=13&amp;lang=en"><img src="assets/stills/13.jpg" width="22%" alt="13 · Is that the final version?"></a> <a href="https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=25&amp;lang=en"><img src="assets/stills/25.jpg" width="22%" alt="25 · Ring the bell"></a> <a href="https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=49&amp;lang=en"><img src="assets/stills/49.jpg" width="22%" alt="49 · Hood and glasses"></a>
</p>

All 64 templates come in English and French, each with a 10-second French video using the native voice from Muse. Scenes 01, 13, 17, 25 and 49 have separate English takes as well. All 69 clips have optional captions.

## Your first scene

1. Open the [travel bag](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=01&lang=en) or the [design studio](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=13&lang=en).
2. Replace the product, choose one visible action and write the spoken line. Check the setting and sound.
3. Select **Copy prompt**. The original clip remains available while you edit.
4. In [Higgsfield](https://fiveminuteai.com/go/higgsfield), select **Video → Muse Video 2.0 → References**. Paste your prompt, choose **9:16**, **10 seconds** and one output. Check the quote before generating.

The prompts are free to adapt for your projects. Video generation uses credits. All characters are fictional. Label the examples as AI-generated demos. Reserve customer testimonials for people who actually used your product.

**Try this check.** Play [scene 15](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=15&lang=en) and follow the French dialogue. The character repeats “je sais jamais où.” The original take shows why it pays to listen through to the end.

## Eight categories, eight scenes each

| Scenes | Category | First example |
| --- | --- | --- |
| 01–08 | Online stores | [The forgotten pocket](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=01&lang=en) |
| 09–16 | Software and SaaS | [The Friday quote](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=09&lang=en) |
| 17–24 | Food and cafés | [The center of the cookie](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=17&lang=en) |
| 25–32 | Local businesses | [Ring the bell](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=25&lang=en) |
| 33–40 | Travel and property | [Behind the curtain](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=33&lang=en) |
| 41–48 | Teaching and creators | [The sideways mic](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=41&lang=en) |
| 49–56 | Lifestyle and leisure | [Hood and glasses](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=49&lang=en) |
| 57–64 | Services and B2B | [The right sample](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#p=57&lang=en) |

## Downloads

Each row includes the template, the complete prompt, a review note and a link to the scene.

- Français · [Markdown](fr/prompts.md) · [CSV](fr/prompts.csv)
- English · [Markdown](en/prompts.md) · [CSV](en/prompts.csv)
- [JSON](data/prompts.json) · [ZIP](https://formation.la-minute-ia.fr/avatars-ugc/ressources/assets/studio-ugc-textes.zip)

## Work offline

Download the repository and open `index.html` in your browser. Favorites stay on your device. Edits last for the current tab. Download your edited prompt to keep it. Sharing a scene always links to the original.

You can also build prompts with Python 3.9 or later. The commands run locally and never start a paid generation.

~~~sh
python3 tools/prompt.py --lang en --list
python3 tools/prompt.py 13 --lang en --fields
python3 tools/prompt.py 13 --lang en --set "RIGHT=Yes, the latest file is on the same link I sent Tuesday."
python3 tools/check.py
~~~

The font files for Bricolage Grotesque and Spline Sans Mono include their [licenses](assets/fonts/).

[La Minute IA](https://la-minute-ia.fr/) · [Studio UGC](https://formation.la-minute-ia.fr/avatars-ugc/ressources/#lang=en)
