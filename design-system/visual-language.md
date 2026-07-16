# 8-Bit Animals — Visual Language

## Evidence and scope

This system is reverse engineered from the supplied 736 × 552 landing-page image. It documents the **8-Bit Animals** interface, not the unrelated Yayoi Kusama screen capture. Measurements are normalized observations where possible; values marked *inferred* are deliberately conservative additions needed to form a reusable system.

## Design philosophy

The visual language is an **editorial auction catalogue rendered through 8-bit game grammar**. It feels collectible, optimistic, and slightly technical rather than nostalgic-for-its-own-sake. The left column provides dense, high-confidence catalogue browsing; the right column makes one animal feel scarce and time-bound.

- **Hierarchy:** the all-caps pixel display headline anchors the catalogue. The large block animal and auction card make the transactional object dominant without hiding the browsing grid.
- **Density:** compact but breathable. Small mono text supports a high number of facts; heavy rules keep it scannable.
- **Spatial rhythm:** a strict 4px base scale, flat rectangular surfaces, and long horizontal rules. Empty space is functional framing around the headline and animal.
- **Interaction philosophy:** controls must look immediate and mechanical. A bid confirms a clear state change; hover and pressed motion should move in whole pixels, not ease smoothly.
- **Perception goal:** users should feel they are browsing a limited, curated digital animal collection, then making a simple, legible bid.

## Non-negotiable visual rules

1. Use no rounded cards, glass, blur, drop shadows, gradients inside cards, or soft UI.
2. Keep all borders and dividers as 1px dark rules. Do not substitute light-gray separators.
3. Pixel display text uses uppercase and hard edges; editorial detail uses compact monospaced text.
4. Product art is voxel / low-poly / block-based with crisp nearest-neighbor rendering. It must not become emoji, photorealistic 3D, or smooth cartoon artwork.
5. The colour field may use the observed lime → mint page gradient; the auction panel may use lavender → sky. Other surfaces remain neutral paper.
6. Elevation comes from composition, contrast, and rules — not floating cards.

## Asset rules

- Animal visual ratio: approximately square; reserve a 1:1 art stage and render it with `image-rendering: pixelated` when raster.
- Use `object-fit: contain`; never crop the featured animal or a catalogue thumbnail.
- Thumbnails are centered inside a fixed rectangular card art stage. The card may crop only the background, never the animal.
- Avatar is a small circular raster only in bidder metadata; it is not a generic decorative pattern.
- Do not add external icon packs. The reference uses text, simple geometric marks, and pixel art.
