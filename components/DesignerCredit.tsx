"use client";

import Image from "next/image";
import { ExternalLink, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function DesignerCredit() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="designer-credit">
      <button
        type="button"
        className="designer-credit__trigger"
        aria-expanded={open}
        aria-controls="designer-links"
        onClick={() => setOpen((value) => !value)}
      >
        <Image src="/yana-ellis-logo.png" alt="Yana Ellis" width={1024} height={1024} sizes="72px" />
        <span><small>Дизайн сайту</small>Yana Ellis</span>
      </button>

      {open && (
        <div id="designer-links" className="designer-credit__popover" role="dialog" aria-label="Контакти дизайнерки Yana Ellis">
          <div className="designer-credit__head">
            <span>Звʼязатися з дизайнеркою</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Закрити"><X size={15} /></button>
          </div>
          <a href="https://t.me/ohyanyo" target="_blank" rel="noreferrer">
            <Send size={17} /><span><small>Telegram</small>@ohyanyo</span><ExternalLink size={14} />
          </a>
          <a href="https://yanaellis.vercel.app" target="_blank" rel="noreferrer">
            <ExternalLink size={17} /><span><small>Портфоліо</small>yanaellis.vercel.app</span><ExternalLink size={14} />
          </a>
        </div>
      )}
    </div>
  );
}
