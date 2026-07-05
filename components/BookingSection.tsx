import { Instagram, MapPin, Phone, Sparkles } from "lucide-react";

export default function BookingSection() {
  return (
    <section id="booking" className="booking-section scroll-mt-16 px-5 py-24 lg:px-10 lg:py-36">
      <div className="booking-section__glow" />
      <div className="relative z-10 mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[1fr_.8fr] lg:items-end">
        <div>
          <div className="mb-6 flex items-center gap-3 text-amber"><Sparkles size={17} /><span className="uppercase tracking-[.26em]">Твій вечір</span></div>
          <h2 className="font-display text-[clamp(3rem,7vw,7rem)] font-black uppercase leading-[.9] tracking-[-.055em]">
            Забронювати<br /><span className="text-outline-amber">столик</span>
          </h2>
          <p className="mt-8 max-w-2xl text-xl font-light text-paper/65 md:text-2xl">
            Хочеш вечір без випадковостей? Напиши нам — і ми притримаємо для тебе місце.
          </p>
        </div>
        <div className="booking-actions">
          <a href="https://instagram.com/v.rogy.drink.bar" target="_blank" rel="noreferrer"><Instagram /><span><small>Instagram</small>@v.rogy.drink.bar</span></a>
          <a href="tel:+380974348660"><Phone /><span><small>Подзвонити</small>+380 97 434 86 60</span></a>
          <a href="https://maps.google.com/?q=Руська+25+Тернопіль" target="_blank" rel="noreferrer"><MapPin /><span><small>Відкрити на Google Maps</small>Руська, 25, Тернопіль</span></a>
        </div>
      </div>
    </section>
  );
}
