# Components and rules

## Button

**Anatomy:** optional 8–12px pixel icon, uppercase label, flat rectangular container.

| Variant | Background | Text | Border | Use |
|---|---|---|---|---|
| Primary | `color.lime` | `color.ink` | none or 1px ink when on paper | `PLACE A BID` |
| Secondary | `color.purple` | `color.paper` | none | `EXPLORE NOW` |
| Text / community | transparent | `color.ink` | none | `JOIN COMMUNITY` |

States: default → hover translates `-1px -1px`; pressed translates `1px 1px`; disabled uses `color.muted` at 45% opacity and never changes layout; loading keeps the label width and replaces the leading icon with a stepped 3-frame indicator. Focus uses the `border.focus` token with a 2px offset.

## CollectionCard

**Anatomy:** 1px bordered rectangle → fixed art stage → 1px divider → name → price / favourite meta row. Keep equal card height within a row. The favourite count is informational, not a substitute for an accessible “like” button.

Variants are only determined by inventory data: standard, selected, sold, and unavailable. Do not colour every card; the reference keeps cards neutral to let art carry variety.

## AuctionPanel

**Anatomy:** gradient surface → status label / number → featured animal art → bordered information panel (name, reserve, remaining time) → bidder identity row → primary bid CTA → three-value metric strip.

The CTA must be a real `<button>`. Time must be programmatic text with a human-readable label. Keep the bordered information card over the gradient; never bake text into an image.

## Header / navigation

Single-row, 1px top/bottom rule treatment. Brand sits left; nav items use `label`; no pills, no icons unless a compact mobile menu is required. Active nav is communicated with an underline or 1px black rule, not colour alone.

## Asset and status primitives

- `PixelIcon`: 8, 12, 16, 20px boxes; square caps and 1px strokes.
- `Avatar`: 20px circle; only for identities.
- `Metric`: `micro` label above `label` value; values align on a baseline.
- `Rule`: a semantic 1px `color.rule` divider — do not recreate this with a shadow.

## Library composition

Atoms: `PixelIcon`, `Rule`, `Avatar`, `Metric`, `Button`.

Molecules: `NavItem`, `CollectionCard`, `BidderRow`, `AuctionFacts`.

Organisms: `SiteHeader`, `CatalogueHero`, `CollectionGrid`, `FeaturedAuctionPanel`, `Homepage`.
