"use client";

import { memo } from "react";
import type { CSSProperties } from "react";
import type { Cocktail } from "@/data/cocktails";

type Props = {
  cocktail: Cocktail;
  index: number;
  highlighted: boolean;
  selected: boolean;
  nearby?: boolean;
  onSelect: (cocktail: Cocktail) => void;
};

function BottleCard({ cocktail, index, highlighted, selected, nearby = false, onSelect }: Props) {
  const tilt = ((cocktail.number * 7) % 9 - 4) * 0.32;
  const scale = 0.975 + (cocktail.number % 4) * 0.008;
  const liquidTop = 17 + (cocktail.number % 5) * 3;

  return (
    <button
      id={`bottle-${cocktail.number}`}
      type="button"
      aria-label={`Пляшка №${cocktail.number}, ${cocktail.name}`}
      className={`bottle-card ${highlighted ? "is-highlighted" : ""} ${selected ? "is-selected" : ""} ${nearby ? "is-nearby" : ""}`}
      style={{
        "--liquid": cocktail.color,
        "--bottle-tilt": `${tilt}deg`,
        "--bottle-scale": scale,
        "--liquid-top": `${liquidTop}px`,
        "--label-tilt": `${((index % 5) - 2) * 0.22}deg`,
      } as CSSProperties}
      onClick={() => onSelect(cocktail)}
    >
      <span className="bottle-card__floor-shadow" />
      <span className="bottle-card__glow" />
      <span className="bottle-card__cap" />
      <span className="bottle-card__cap-ring" />
      <span className="bottle-card__neck" />
      <span className="bottle-card__shoulder" />
      <span className="bottle-card__body">
        <span className="bottle-card__liquid" />
        <span className="bottle-card__meniscus" />
        <span className="bottle-card__shine" />
        <span className="bottle-card__refraction" />
        <span className="bottle-card__label">
          <span className="bottle-card__brand">V ROHY</span>
          <span className="bottle-card__name">{cocktail.name}</span>
          <strong>{cocktail.number}</strong>
          <i aria-hidden="true">⌁</i>
        </span>
        <span className="bottle-card__base" />
      </span>
      <span className="bottle-card__caption">№{cocktail.number}</span>
    </button>
  );
}

export default memo(BottleCard);
