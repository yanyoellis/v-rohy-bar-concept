"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import type { Cocktail } from "@/data/cocktails";

export default function PourAnimation({ cocktail }: { cocktail: Cocktail }) {
  return (
    <div className="pour-scene" style={{ "--liquid": cocktail.color } as CSSProperties}>
      <motion.div
        className="pour-bottle"
        initial={{ x: -80, y: 40, rotate: -4, opacity: 0 }}
        animate={{ x: 0, y: -20, rotate: 72, opacity: 1 }}
        transition={{ x: { duration: .65 }, y: { duration: .65 }, rotate: { delay: .55, duration: .8, ease: [.65, 0, .35, 1] } }}
      >
        <motion.span className="pour-bottle__cork" initial={{ opacity: 1 }} animate={{ opacity: 0, x: 14, y: -18, rotate: 25 }} transition={{ delay: .45, duration: .3 }} />
        <span className="pour-bottle__rim" />
        <span className="pour-bottle__neck" />
        <span className="pour-bottle__body"><i /><b>{cocktail.number}</b></span>
      </motion.div>
      <motion.div
        className="liquid-stream"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
        transition={{ delay: 1.32, duration: 1.3, times: [0, .18, .82, 1] }}
      />
      <div className="pour-glass">
        <motion.span initial={{ height: "4%" }} animate={{ height: "68%" }} transition={{ delay: 1.35, duration: 1.15, ease: "easeOut" }} />
      </div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 2.6 }}>
        НАЛИВАЄМО №{cocktail.number}
      </motion.p>
    </div>
  );
}
