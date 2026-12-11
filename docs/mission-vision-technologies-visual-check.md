# Mission, Vision, and Technologies visual check

Rendered against the local Vite preview on 2026-12-11.

## Confirmed behavior

- Mission panel: no visible eyebrow heading; button reads **Mission**.
- Vision panel: no visible eyebrow heading; button reads **Vision**.
- Technologies panel: no visible eyebrow heading; button reads **Technologies**.
- The same fixed hero video remains behind the scrolling story panels.
- The account control uses a borderless outline icon with no circular boundary.

## Captured previews

- Mission state: `/home/ubuntu/screenshots/5173-iuyf9dt93pl0agp_2026-12-11_08-21-45_9621.webp`
- Vision state: `/home/ubuntu/screenshots/5173-iuyf9dt93pl0agp_2026-12-11_08-21-58_8567.webp`
- Desktop viewport preview: `docs/visual-checks/desktop.png` at 1440×900.
- Tablet viewport preview: `docs/visual-checks/tablet.png` at 768×1024.
- Mobile viewport preview: `docs/visual-checks/mobile.png` at 390×844.

## Automated validation

- `npm run lint`: passed with 7 pre-existing Fast Refresh warnings and 0 errors.
- `npm run build`: passed successfully.
- CDP scroll checks passed at 1440×900, 768×1024, and 390×844: no horizontal overflow; video remains visible inside the story and hides after the story boundary.
