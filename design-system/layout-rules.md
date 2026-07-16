# Layout and responsive rules

## Desktop reference blueprint (736 × 552 image)

- Outer colour field: approximately 36px on every side of the white/lavender product surface.
- Main surface: two columns. Left catalogue is ~55.5% (368px); right auction stage is ~44.5% (296px).
- The dividing edge is a hard vertical boundary — no gutter and no shadow.
- Left inner padding is 28–30px (*inferred from visible rule alignment*). Right content uses 30px horizontal inset.
- Header: a single 1px horizontal rule; brand at left, 4 compact nav items centered/right, a small square utility mark at far right.
- Left hero: headline, 1 body paragraph, then a two-action row. Catalogue begins after a 24px section break.
- Grid: three equal collection cards with ~8px gaps; card borders are 1px. At reference scale, card outer width is ~94px.
- Right auction: image occupies upper-middle; metadata card is pinned to lower-middle. A bottom metric strip is aligned to panel padding.

## Breakpoints (inferred)

| Range | Structure |
|---|---|
| `≥ 960px` | Maintain a two-column split; catalogue has 3 cards across. Cap page at a 1200px content width while colour field remains full bleed. |
| `640–959px` | Keep the two-column relationship only if each panel remains at least 320px. Otherwise stack catalogue then auction. Cards remain 3-up if minimum card width is 96px. |
| `< 640px` | One column. Header becomes brand + compact menu trigger; hero actions wrap; collection grid uses 2 columns, then 1 column below 360px. Auction panel follows catalogue and retains its gradient. |

## Spacing discipline

Only use values from `space` tokens. The default component cadence is: 8px inside micro-elements, 12px between label/value pairs, 16px inside cards, 24px between content groups, and 32px between sections. Do not introduce 10px, 14px, 18px, or 22px spacing just to compensate visually; propose a token first.
