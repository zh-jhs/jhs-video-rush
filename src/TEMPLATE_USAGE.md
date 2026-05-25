# Daily Choice Templates

The reusable Remotion templates live in `templates.tsx`. Shared assets live in
`public/assets/common`.

For a new card video, add one new file under `src/videos`, using
`src/videos/charizard.ts` as the example. Then export it from
`src/videos/index.ts` and register a Remotion composition in `Root.tsx`.

Reusable templates:

- `cardShowcase`: first card display. Swap `cardImage`, `backgroundImage`, `logoImage`, and captions.
- `dailyChoiceQuickShow`: fast "今日之选" product/card reveal. Swap `fanImages`, `packImage`, `featuredCardImage`, `heroCardImage`, and `title`.
- `priceIntro`: price chart and stat boxes. Swap `cardImage`, `logoImage`, `gradeLogoImage`, prices, labels, and `stats`.
- `appOutro`: closing app promo. Swap `appScreenshot`, `logoImage`, and `caption`.

The card introduction section is intentionally left as `cardIntroStoryboard` / `CardIntroScene` for now because that part is content-specific and you said not to build it as a template yet.

Asset names are relative to `public/assets`. Shared template assets live in `public/assets/common`:

- `common/logo.png`
- `common/magnifier.png`
- `common/phone-page.jpg`
- `common/psa10-logo.png`
