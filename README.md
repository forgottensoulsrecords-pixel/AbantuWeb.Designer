# AbantuWeb — MaWeb Character Assets

**Character:** MaWeb  
**Person represented:** Nontombi Thabile Blose  
**Role:** Female developer  
**Universe:** AbantuWeb.Designer — The Kasi Digital Universe

## Included

- `png/maweb-master-transparent.png` — transparent master character artwork
- `webp/maweb-master-transparent.webp` — lossless WebP version for web use
- `preview/maweb-master-white-background.png` — original white-background artwork
- `preview/maweb-master-preview.jpg` — quick visual preview
- `metadata/character.json` — character identity and asset status

## Validation

- PNG and WebP files were opened and verified after export.
- Transparent master has an alpha channel.
- Character is isolated from the white background.
- Original white-background artwork is retained as a visual fallback.

## Animation status

The following are **not included yet** and must be produced as real frame sequences before being called animations:

- Walking
- Coding
- Talking
- Waving

Do not create fake GIFs by repeatedly displaying a still image. Add genuine frame sequences or sprite sheets when available.

## Suggested website usage

```html
<picture>
  <source
    srcset="/assets/characters/maweb/webp/maweb-master-transparent.webp"
    type="image/webp"
  />
  <img
    src="/assets/characters/maweb/png/maweb-master-transparent.png"
    alt="MaWeb, AbantuWeb female developer"
    width="420"
    loading="lazy"
  />
</picture>
```

## Suggested repository location

`assets/characters/maweb/`

Copy the contents of this pack into that folder.
