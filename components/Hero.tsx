"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="hero-scene relative min-h-[780px] overflow-hidden pt-16 lg:min-h-screen">
      <div className="hero-neon hero-neon--left" />
      <div className="hero-neon hero-neon--right" />
      <div className="hero-shelf hero-shelf--one" />
      <div className="hero-shelf hero-shelf--two" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1500px] items-center gap-10 px-5 py-16 lg:grid-cols-[1.1fr_.9fr] lg:px-10">
        <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, ease: [.22, 1, .36, 1] }}>
          <div className="mb-7 flex items-center gap-3 text-xs uppercase tracking-[.26em] text-amber">
            <span className="h-px w-10 bg-amber" />
            <MapPin size={14} /> Тернопіль · Руська, 25
          </div>
          <h1 className="font-display text-[clamp(4.3rem,11vw,11.5rem)] font-black leading-[.78] tracking-[-.08em] text-paper">
            V<br /><span className="text-outline">ROHY</span>
          </h1>
          <p className="mt-8 max-w-xl font-display text-xl leading-snug md:text-2xl">
            Бар у Тернополі, де кожна пляшка має свій номер.
          </p>
          <p className="mt-4 max-w-lg text-lg font-light text-paper/60">
            Коктейлі, атмосфера, вечори, які залишаються в памʼяті.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#menu" className="btn-primary group">
              Відкрити меню <ArrowDown className="transition-transform group-hover:translate-y-1" size={18} />
            </a>
            <a href="#booking" className="btn-ghost">Забронювати столик</a>
          </div>
        </motion.div>

        <motion.div className="relative mx-auto hidden h-[620px] w-full max-w-[570px] lg:block" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .25, duration: 1 }}>
          <div className="absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber/20 shadow-[0_0_90px_rgba(216,155,69,.12)]" />
          <div className="absolute left-[8%] top-[16%] rotate-[-7deg]">
            <div className="brand-mark brand-mark--hero">
              <Image src="/v-rohy-logo.svg" alt="Логотип V Rohy" width={900} height={420} priority />
            </div>
            <span className="absolute -bottom-8 right-3 rotate-[7deg] font-display text-xs uppercase tracking-[.22em] text-paper/50">коктейльна №66</span>
          </div>
          <div className="hero-bottle absolute bottom-2 right-[12%]" aria-hidden="true">
            <div className="hero-bottle__cap" />
            <div className="hero-bottle__neck" />
            <div className="hero-bottle__body">
              <div className="hero-bottle__liquid" />
              <div className="hero-bottle__label"><small>ГАРБУЗ-МАРЦИПАН</small><strong>66</strong><span>⌁</span></div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-7 bg-gradient-to-b from-[#59331c] to-[#190c07] shadow-[0_-10px_25px_rgba(216,155,69,.15)]" />
        </motion.div>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-b from-transparent to-ink" />
    </section>
  );
}
