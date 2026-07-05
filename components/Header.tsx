"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/95">
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 lg:px-10">
        <a href="#top" aria-label="V Rohy — на початок" className="brand-mark brand-mark--small">
          <Image src="/v-rohy-logo.svg" alt="V Rohy" width={900} height={420} priority />
        </a>

        <nav className="hidden items-center gap-8 text-sm uppercase tracking-[.22em] text-paper/70 md:flex">
          <a className="transition hover:text-amber" href="#menu">Пляшки</a>
          <Link className="transition hover:text-amber" href="/znaydi-sviy-kokteyl">Знайди свій</Link>
          <a className="transition hover:text-amber" href="#snacks">Закусь</a>
          <a className="transition hover:text-amber" href="#gallery">Фото</a>
          <a className="transition hover:text-amber" href="#booking">Контакти</a>
        </nav>

        <a href="#booking" className="hidden border border-amber/50 px-4 py-2 text-xs uppercase tracking-[.2em] text-amber transition hover:bg-amber hover:text-ink md:block">
          Забронювати
        </a>
        <button onClick={() => setOpen(!open)} className="p-2 text-paper md:hidden" aria-label="Відкрити меню">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-white/10 bg-ink px-5 py-5 text-lg uppercase tracking-[.18em] md:hidden">
          <a onClick={() => setOpen(false)} className="border-b border-white/10 py-3" href="#menu">Пляшки</a>
          <Link onClick={() => setOpen(false)} className="border-b border-white/10 py-3" href="/znaydi-sviy-kokteyl">Знайди свій</Link>
          <a onClick={() => setOpen(false)} className="border-b border-white/10 py-3" href="#snacks">Закусь</a>
          <a onClick={() => setOpen(false)} className="border-b border-white/10 py-3" href="#gallery">Фото</a>
          <a onClick={() => setOpen(false)} className="py-3" href="#booking">Контакти</a>
        </nav>
      )}
    </header>
  );
}
