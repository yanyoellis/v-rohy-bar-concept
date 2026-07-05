"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CalendarDays, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Cocktail } from "@/data/cocktails";
import { flavorMark } from "@/data/cocktails";
import PourAnimation from "./PourAnimation";

type Props = { cocktail: Cocktail | null; onClose: () => void; secondaryLabel?: string };

export default function BottleModal({ cocktail, onClose, secondaryLabel = "Назад до полиці" }: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!cocktail) return;
    setReady(false);
    const timer = window.setTimeout(() => setReady(true), 2450);
    const key = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [cocktail, onClose]);

  return (
    <AnimatePresence>
      {cocktail && (
        <motion.div className="bottle-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button onClick={onClose} className="bottle-modal__close" aria-label="Закрити"><X /></button>
          <div className="bottle-modal__noise" />
          <div className="bottle-modal__inner">
            <PourAnimation key={cocktail.number} cocktail={cocktail} />
            <AnimatePresence>
              {ready && (
                <motion.article
                  className="cocktail-ticket"
                  initial={{ opacity: 0, x: 45, rotate: 2 }}
                  animate={{ opacity: 1, x: 0, rotate: -1 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: .55, ease: [.22, 1, .36, 1] }}
                >
                  <div className="cocktail-ticket__topline"><span>V ROHY · ТЕРНОПІЛЬ</span><span>50 ₴</span></div>
                  <div className="cocktail-ticket__number">№{cocktail.number}</div>
                  <h2>{cocktail.name}</h2>
                  <div className="cocktail-ticket__rule" />
                  <dl>
                    <div><dt>Смак</dt><dd><b>{flavorMark[cocktail.flavor]}</b> {cocktail.flavor}</dd></div>
                    <div><dt>Склад</dt><dd>{cocktail.composition}</dd></div>
                  </dl>
                  <a href="#booking" onClick={onClose} className="btn-primary w-full justify-center"><CalendarDays size={18} /> Забронювати столик</a>
                  <button onClick={onClose} className="cocktail-ticket__back"><ArrowLeft size={17} /> {secondaryLabel}</button>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
