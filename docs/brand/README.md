# Brand - mehedi hasan

## Symbol

An M and an H that share one stem: one person who builds the website and stays to support it.
The aqua crossbar is the signature, and it doubles as the H's bar.

- Primary tile (light surfaces): navy gradient `#17295f -> #0a1438`, white glyph, aqua bar `#3fd0d9` - `logo-mark-navy.svg`
- Dark surfaces / app icon: blue gradient `#4b8bff -> #155cee -> #0f4fd8`, white glyph, mint bar `#a5f0f3` - `logo-mark-blue.svg`
- Favicon: blue tile with thicker 7.4px strokes for 16px legibility - `favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-512.png`

Geometry (64 x 64 viewBox, tile rx 16): left stem x 14.5, shared stem x 32, right stem x 49.5;
top y 17.6, bottom y 46.8; M valley y 32.2; crossbar y 32.6 from x 32.2 to 49.5; stroke 6.1, round caps/joins.
Clear space: 25% of the tile on all sides. Minimum size: 24px (tile), 16px (favicon variant).

## Wordmark

- Type: Figtree (OFL). "mehedi" 650, "hasan" 500, tracking -0.04em, lowercase.
- Light: "mehedi" ink `#15171c`, "hasan" slate `#4c5566`, dot aqua `#2bb9c4`.
- Dark: "mehedi" white, "hasan" `#9aa7c7`, dot `#3fd0d9`.
- The square dot after the name is a live cursor; it blinks on logo hover.

## Usage in the site

- `src/components/Logo.astro` (tone="navy" | "blue") renders the tile mark.
- Header: navy tile + lowercase wordmark; Footer: blue tile + wordmark; Orbit centre: navy tile in white badge.
- OG images (`public/og.jpg`, `public/img/og/*.jpg`) use the navy tile + wordmark on the sky gradient.

Do not stretch, recolor the glyph, rotate the tile, or place the navy tile on a dark navy background without a container.
