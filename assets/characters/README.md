# Abantu Street Toon — character and illustration library

This folder is the canonical visual-identity registry for the AbantuWeb character universe. See `registry.json` for character names, roles, identity notes, current asset status and requested actions.

## Production guardrails

- Use the approved owner-provided character artwork and source photographs. Do not invent, substitute or infer a real person's likeness.
- Keep the same facial identity, skin tone, body proportions, signature features and outfit details across portrait, full-body, expression, pose and outfit exports.
- Treat every requested asset as **pending** until a real approved file is present. A still image, montage, or pose grid is not automatically a usable animation sequence.
- Only label an action animated when a genuine sequence or sprite sheet exists and has been reviewed.
- Preserve transparent masters; export compressed web variants separately. Include alt text, dimensions, source, approval and license/provenance notes.
- Do not copy third-party reference images into the site without permission or a suitable license. Inspiration links are not asset licenses.

## Recommended file structure

```text
assets/characters/
  registry.json
  README.md
  sakhile-chiliza/
    character.json
    portrait.png
    full-body.png
    avatar.webp
    expressions/{neutral,smile,thinking,talking}.png
    poses/{typing,walking,waving}.png
    outfits/{signature,alternate-01}.png
    animation/{typing,walking,talking,waving}/frame-001.png
  maweb/
    character.json
    portrait.png
    full-body.png
    avatar.webp
    expressions/{neutral,smile,thinking,talking}.png
    poses/{typing,walking,waving}.png
  gogo-digital/ ...
  bra-business/ ...
  taxi-boss/ ...
  dj-digital/ ...
  mama-kasi/ ...
  future-kid/ ...
```

## Canonical character names

- Sakhile Chiliza — Lead Developer
- MaWeb — Female developer
- Gogo Digital — Gogo Ka Thingo, Community guide
- Bra Business — Dibanto Magubane, Business consultant
- Taxi Boss — Spikili, Transport specialist
- DJ Digital — FORGOTTEN SOULs, Entertainment specialist
- Mama Kasi — Mam Khancela, Family and community guide
- Future Kid — Thingo Lwemvelo, Technology and innovation guide

Artwork for the six additional characters is not present in the registry yet. Upload approved source photos/artwork and tell us the preferred outfits, signature features and likeness approval before generating character-specific assets.
