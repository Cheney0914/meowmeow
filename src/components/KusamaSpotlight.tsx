"use client";

import { useState } from "react";

export function KusamaSpotlight() {
  const [visible, setVisible] = useState(true);
  const [added, setAdded] = useState(false);

  if (!visible) return null;

  return (
    <section className="kusama-spotlight" aria-labelledby="kusama-title">
      <header className="kusama-spotlight__header">
        <h1 id="kusama-title">Yayoi Kusama</h1>
        <button
          type="button"
          className="kusama-close"
          onClick={() => setVisible(false)}
          aria-label="Close artist spotlight"
        >
          <span aria-hidden>×</span>
        </button>
      </header>

      <div className="kusama-spotlight__figure" aria-hidden="true">
        <div className="kusama-hair kusama-hair--top" />
        <div className="kusama-hair kusama-hair--left" />
        <div className="kusama-hair kusama-hair--right" />
        <div className="kusama-head">
          <i className="kusama-brow kusama-brow--left" />
          <i className="kusama-brow kusama-brow--right" />
          <i className="kusama-eye kusama-eye--left" />
          <i className="kusama-eye kusama-eye--right" />
          <i className="kusama-nose" />
          <i className="kusama-mouth" />
        </div>
        <div className="kusama-neck" />
        <div className="kusama-body">
          <i className="kusama-dot kusama-dot--one" />
          <i className="kusama-dot kusama-dot--two" />
          <i className="kusama-dot kusama-dot--three" />
          <i className="kusama-dot kusama-dot--four" />
        </div>
      </div>

      <div className="kusama-spotlight__story">
        <p>
          Her polka dots are both artistic revelry and spiritual remedy. From psychiatric hospitals to world-class museums, Yayoi Kusama created a healing yet psychedelic visual universe through infinite repetitions.
        </p>
        <button
          type="button"
          className="kusama-cart"
          onClick={() => setAdded(true)}
          aria-live="polite"
        >
          {added ? "Added to shopping cart" : "Add to shopping cart"}
        </button>
      </div>
    </section>
  );
}
