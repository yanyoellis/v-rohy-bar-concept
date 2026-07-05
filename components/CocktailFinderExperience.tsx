"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import BottleCard from "./BottleCard";
import BottleModal from "./BottleModal";
import DesignerCredit from "./DesignerCredit";
import { cocktails, type Cocktail } from "@/data/cocktails";

type Phase = "idle" | "camera" | "bottle" | "pour";

function cocktailNumberFromDate(isoDate: string): number {
  const [year, month, day] = isoDate.split("-");
  const dateNumber = Number(`${day}${month}${year}`);
  return dateNumber % 81 || 81;
}

export default function CocktailFinderExperience() {
  const [date, setDate] = useState("");
  const [chosen, setChosen] = useState<Cocktail | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [modalCocktail, setModalCocktail] = useState<Cocktail | null>(null);
  const shelfRef = useRef<HTMLDivElement>(null);

  const startReveal = useCallback((cocktail: Cocktail) => {
    setChosen(cocktail);
    setPhase("camera");
  }, []);
  const ignoreSelect = useCallback(() => undefined, []);

  useEffect(() => {
    if (!chosen) return;

    const target = shelfRef.current?.querySelector<HTMLElement>(`#bottle-${chosen.number}`);
    if (target && shelfRef.current) {
      const left = target.offsetLeft - shelfRef.current.clientWidth / 2 + target.clientWidth / 2;
      shelfRef.current.scrollTo({ left, behavior: "smooth" });
    }

    const bottleTimer = window.setTimeout(() => setPhase("bottle"), 600);
    const pourTimer = window.setTimeout(() => {
      setPhase("pour");
      setModalCocktail(chosen);
    }, 1100);

    return () => {
      window.clearTimeout(bottleTimer);
      window.clearTimeout(pourTimer);
    };
  }, [chosen]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!date || phase !== "idle") return;

    const number = cocktailNumberFromDate(date);
    const cocktail = cocktails.find((item) => item.number === number);
    if (cocktail) startReveal(cocktail);
  };

  const reset = () => {
    setModalCocktail(null);
    setChosen(null);
    setPhase("idle");
    setDate("");
  };

  return (
    <main className="finder-page min-h-screen text-paper">
      <header className="finder-header">
        <Link href="/" className="finder-header__back"><ArrowLeft size={17} /> На головну</Link>
        <Link href="/" aria-label="V Rohy — на головну" className="brand-mark finder-header__logo">
          <Image src="/v-rohy-logo.svg" alt="V Rohy" width={900} height={420} priority />
        </Link>
        <span>Тернопіль · Руська, 25</span>
      </header>

      <section className="finder-intro">
        <div className="finder-intro__copy">
          <p className="eyebrow"><Sparkles size={14} /> Перша зустріч з V Rohy</p>
          <h1>Знайди<br /><span>свій коктейль</span></h1>
          <p className="finder-intro__lead">81 коктейль — складно обрати.<br />Дозволь цифрам зробити це за тебе.</p>

          <form className="finder-form" onSubmit={handleSubmit}>
            <label htmlFor="birth-date">Оберіть дату народження</label>
            <div className="finder-date">
              <CalendarDays size={21} />
              <input
                id="birth-date"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                disabled={phase !== "idle"}
                required
              />
            </div>
            <button type="submit" disabled={!date || phase !== "idle"}>
              <span>{phase === "idle" ? "Показати мій коктейль" : "Шукаємо твою пляшку…"}</span>
              <i aria-hidden="true">→</i>
            </button>
          </form>
          <p className="finder-intro__note">Це гра для легкого вибору, не астрологія і не нумерологія.</p>
        </div>

        <div className={`finder-stage finder-stage--${phase}`}>
          <div className="finder-stage__topline"><span>ПОЛИЦЯ 01—81</span><span>{chosen ? `ШУКАЄМО №${chosen.number}` : "ОБЕРИ ДАТУ"}</span></div>
          <div ref={shelfRef} className="finder-shelf" aria-live="polite">
            <div className="finder-shelf__track">
              {cocktails.map((cocktail, index) => (
                <BottleCard
                  key={cocktail.number}
                  cocktail={cocktail}
                  index={index}
                  highlighted={phase === "camera" && chosen?.number === cocktail.number}
                  selected={phase === "bottle" && chosen?.number === cocktail.number}
                  nearby={Boolean(chosen && Math.abs(chosen.number - cocktail.number) <= 2 && chosen.number !== cocktail.number)}
                  onSelect={phase === "idle" ? startReveal : ignoreSelect}
                />
              ))}
            </div>
          </div>
          <div className="finder-stage__plank" />
          <div className="finder-stage__hint">Пляшки рухаються · камера знайде твою</div>
          <span className="finder-stage__shade" />
        </div>
      </section>

      <BottleModal cocktail={modalCocktail} onClose={reset} secondaryLabel="Обрати інший коктейль" />
      <div className="finder-designer"><DesignerCredit /></div>
    </main>
  );
}
