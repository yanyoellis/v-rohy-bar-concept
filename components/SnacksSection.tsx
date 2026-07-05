"use client";

import { motion } from "framer-motion";

const cards = [
  { kicker: "До пляшки", title: "Закусь", items: ["Джерки", "Кукурудза", "Арахіс", "Сир копчений"], rotate: "-1.5deg" },
  { kicker: "Запити", title: "Без градусу", items: ["Чай", "Кола", "Швепс", "Енергетик"], rotate: "1deg" },
  { kicker: "Тільки зараз", title: "Напій сезону", items: ["Зимовий суп", "50 ₴"], rotate: "-.5deg" },
];

export default function SnacksSection() {
  return (
    <section id="snacks" className="counter-section scroll-mt-20 px-5 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1300px]">
        <p className="eyebrow text-center">Ще щось?</p>
        <h2 className="mb-14 text-center font-display text-4xl font-black uppercase md:text-6xl">На стійку</h2>
        <div className="grid gap-7 md:grid-cols-3">
          {cards.map((card, index) => (
            <motion.article
              key={card.title}
              className="paper-note"
              style={{ rotate: card.rotate }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * .12 }}
              whileHover={{ y: -7, rotate: "0deg" }}
            >
              <small>{card.kicker}</small>
              <h3>{card.title}</h3>
              <ul>{card.items.map((item) => <li key={item}><span>—</span>{item}</li>)}</ul>
              <div className="paper-note__pin" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
