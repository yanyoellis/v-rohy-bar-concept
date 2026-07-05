"use client";

import { Search, X } from "lucide-react";

type Props = {
  value: string;
  count: number;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

export default function SearchBottle({ value, count, onChange, onSubmit }: Props) {
  return (
    <form
      className="search-bottle"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <Search size={20} className="shrink-0 text-amber" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Знайти коктейль за номером або назвою"
        aria-label="Пошук коктейлю"
      />
      {value && <span className="hidden whitespace-nowrap text-xs uppercase tracking-widest text-paper/45 sm:block">{count} знайдено</span>}
      {value && <button type="button" onClick={() => onChange("")} aria-label="Очистити пошук"><X size={18} /></button>}
      <button type="submit" className="search-bottle__submit">Знайти</button>
    </form>
  );
}
