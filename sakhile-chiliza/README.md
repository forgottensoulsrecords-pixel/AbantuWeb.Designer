# Sakhile Chiliza — AbantuWeb character assets

Approved character: **Sakhile Chiliza**
Role: **Lead Developer**
Visual identity source: the approved single-character master artwork supplied in this conversation.

## Contents
- `master.png` — transparent full-body master artwork.
- `master-512.png`, `master-1024.png`, `master-1536.png` — responsive exports from the same master.
- `portrait.png` — transparent upper-body portrait crop.
- `avatar-800.png` — square transparent avatar crop.

## Identity and validation
All included image files are derived from the same approved individual master artwork. No faces or poses were cut from the multi-character sticker sheet. The white background was removed using connected-edge background segmentation; the original master was not redrawn.

## Animation status
Walking, coding, talking and waving are **not included as animation frames yet**. The available source master shows a crossed-arms pose only. Do not label the master as a movement animation or fabricate animation loops from it. Add future pose artwork only after it is checked against the approved face, haircut, goatee, skin tone, tattoos, chain, watch and black AbantuWeb outfit.

## Suggested GitHub location
`assets/characters/sakhile-chiliza/`

## Example HTML
```html
<img
  src="/assets/characters/sakhile-chiliza/master-1024.png"
  alt="Sakhile Chiliza, AbantuWeb Lead Developer"
  width="420"
  height="auto"
/>
```

## Example CSS
```css
.character-sakhile {
  display: block;
  width: min(100%, 26rem);
  height: auto;
  object-fit: contain;
}
```
