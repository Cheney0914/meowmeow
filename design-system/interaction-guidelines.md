# Interaction and accessibility

## Motion

Movement is minimal and discrete: `80ms steps(2,end)` for press feedback, `120ms steps(3,end)` for hover, and `240ms steps(6,end)` only for panel/content reveals. Do not use spring, bounce, blur, or parallax. Honour `prefers-reduced-motion` by removing movement and keeping colour/keyline feedback.

## Behaviour rules

- Bidding requires a clear pending, success, and failure state. Preserve the original CTA label area to prevent layout shift.
- Countdown changes should update text accessibly (`aria-live="polite"` at most once per minute unless the final minute requires greater frequency).
- A selected card gets a 1px outline or a one-pixel translate, never a soft shadow.
- Keyboard focus is always visible and must have sufficient contrast against lime, lavender, sky, and paper.
- Minimum target size is 36 × 36px even when the visible pixel-control is smaller.

## Contrast and semantic constraints

`color.ink` on `color.paper` and `color.lime` is the baseline pairing. Do not use white body text directly on lime. Pair white text only with the purple action surface after contrast testing. Every animal image needs meaningful alt text; decorative pixel marks need `aria-hidden`.
