"use client";

import BottleCard from "./BottleCard";
import { memo } from "react";
import type { Cocktail } from "@/data/cocktails";

type Props = {
  bottles: Cocktail[];
  shelfIndex: number;
  highlighted: Set<number>;
  selected: Cocktail | null;
  onSelect: (cocktail: Cocktail) => void;
};

function BottleShelf({ bottles, shelfIndex, highlighted, selected, onSelect }: Props) {
  const first = bottles[0]?.number;
  const last = bottles.at(-1)?.number;

  return (
    <div className="shelf-row">
      <div className="shelf-row__meta">
        <span>ПОЛИЦЯ {String(shelfIndex + 1).padStart(2, "0")}</span>
        <span>{String(first).padStart(2, "0")}—{String(last).padStart(2, "0")}</span>
      </div>
      <div className="shelf-row__bottles">
        {bottles.map((bottle, index) => (
          <BottleCard
            key={bottle.number}
            cocktail={bottle}
            index={index}
            highlighted={highlighted.has(bottle.number)}
            selected={selected?.number === bottle.number}
            onSelect={onSelect}
          />
        ))}
      </div>
      <div className="shelf-plank"><span /></div>
    </div>
  );
}

export default memo(BottleShelf);
