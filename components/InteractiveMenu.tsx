"use client";

import { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { cocktails, flavorMark, type Cocktail, type Flavor } from "@/data/cocktails";
import BottleShelf from "./BottleShelf";
import BottleModal from "./BottleModal";
import SearchBottle from "./SearchBottle";

const flavorOrder: Flavor[] = ["солодко", "збалансовано", "міцно", "кисло", "тільки в рогах"];

export default function InteractiveMenu() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Cocktail | null>(null);
  const [activeFlavor, setActiveFlavor] = useState<Flavor | null>(null);

  const matches = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("uk");
    if (!needle) return cocktails;
    return cocktails.filter((item) => String(item.number).includes(needle) || item.name.toLocaleLowerCase("uk").includes(needle));
  }, [query]);

  const filteredMatches = useMemo(
    () => matches.filter((item) => !activeFlavor || item.flavor === activeFlavor),
    [activeFlavor, matches],
  );
  const highlighted = useMemo(
    () => new Set(query.trim() || activeFlavor ? filteredMatches.map((item) => item.number) : []),
    [activeFlavor, filteredMatches, query],
  );
  const shelves = useMemo(() => Array.from({ length: Math.ceil(cocktails.length / 9) }, (_, i) => cocktails.slice(i * 9, i * 9 + 9)), []);

  const findAndScroll = useCallback(() => {
    if ((!query.trim() && !activeFlavor) || filteredMatches.length === 0) return;
    document.getElementById(`bottle-${filteredMatches[0].number}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [activeFlavor, filteredMatches, query]);

  return (
    <section id="menu" className="menu-room relative scroll-mt-16 py-24 lg:py-32">
      <div className="menu-room__light" />
      <div className="relative z-10 mx-auto max-w-[1500px] px-4 lg:px-10">
        <motion.div className="mb-12 grid items-end gap-8 lg:grid-cols-[1fr_auto]" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div>
            <p className="eyebrow">Коктейльна карта · 01—81</p>
            <h2 className="section-title">Меню<br /><span>пляшок</span></h2>
            <p className="mt-5 max-w-xl text-lg font-light text-paper/60 md:text-xl">
              Обери номер, натисни на пляшку — і бар наллє тобі твій коктейль.
            </p>
          </div>
          <div className="one-price-stamp"><span>ONE PRICE</span><strong>50 ₴</strong><small>НА ВСЕ</small></div>
        </motion.div>

        <div className="sticky top-16 z-30 -mx-4 mb-10 border-y border-white/10 bg-[#0a0807]/[.98] px-4 py-4 shadow-2xl lg:mx-0 lg:rounded-sm lg:border">
          <SearchBottle value={query} count={query ? filteredMatches.length : 0} onChange={setQuery} onSubmit={findAndScroll} />
          <div className="flavor-legend">
            {flavorOrder.map((flavor) => (
              <button
                key={flavor}
                type="button"
                aria-pressed={activeFlavor === flavor}
                className={activeFlavor === flavor ? "is-active" : ""}
                onClick={() => setActiveFlavor((current) => current === flavor ? null : flavor)}
              >
                <b>{flavorMark[flavor]}</b>{flavor}
              </button>
            ))}
          </div>
        </div>

        {(query || activeFlavor) && filteredMatches.length === 0 && (
          <div className="mb-8 border border-blood/50 bg-blood/10 p-4 text-center uppercase tracking-[.18em] text-paper/70">
            За цим фільтром пляшки на полиці немає
          </div>
        )}

        <div className={`bar-cabinet ${activeFlavor || query ? "is-filtering" : ""}`}>
          <div className="bar-cabinet__rail"><span>V</span><i /><span>R</span></div>
          {shelves.map((shelf, index) => (
            <BottleShelf
              key={index}
              bottles={shelf}
              shelfIndex={index}
              highlighted={highlighted}
              selected={selected}
              onSelect={setSelected}
            />
          ))}
          <div className="bar-cabinet__base">ОБЕРИ СВОЮ · НАТИСНИ НА ПЛЯШКУ · ДИВИСЬ, ЯК НАЛИВАЄМО</div>
        </div>
      </div>

      <BottleModal cocktail={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
