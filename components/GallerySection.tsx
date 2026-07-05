"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Instagram } from "lucide-react";

const gallery = [
  {
    src: "/gallery/bar-interior.jpg",
    alt: "Інтерʼєр бару V Rohy з пронумерованими пляшками та гостями",
    caption: "Світло, полички, свої люди",
    className: "gallery-card--hero",
    position: "center",
  },
  {
    src: "/gallery/colorful-shots.jpg",
    alt: "Гості V Rohy цокаються різнокольоровими шотами",
    caption: "Смакота в кожній краплині",
    className: "gallery-card--wide",
    position: "center",
  },
  {
    src: "/gallery/bottle-wall.jpg",
    alt: "Гості біля стіни фірмових пляшок V Rohy",
    caption: "За стійкою",
    className: "gallery-card--small",
    position: "center 18%",
  },
  {
    src: "/gallery/guest-shot.jpg",
    alt: "Гість V Rohy роздивляється шот",
    caption: "Той самий вибір",
    className: "gallery-card--small",
    position: "center 28%",
  },
] as const;

export default function GallerySection() {
  return (
    <section id="gallery" className="gallery-section scroll-mt-16 px-5 py-24 lg:px-10 lg:py-32">
      <div className="gallery-section__glow" />
      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Живі кадри · Instagram</p>
            <h2 className="section-title text-[clamp(3.2rem,7vw,7.5rem)]">Всередині<br /><span>V Rohy</span></h2>
          </div>
          <a
            href="https://www.instagram.com/v.rogy.drink.bar/"
            target="_blank"
            rel="noreferrer"
            className="gallery-instagram"
          >
            <Instagram size={19} /> @v.rogy.drink.bar <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="gallery-grid">
          {gallery.map((photo, index) => (
            <motion.figure
              key={photo.src}
              className={`gallery-card ${photo.className}`}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: .65, delay: index * .09, ease: [.22, 1, .36, 1] }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={index === 0 ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 38vw"}
                className="gallery-card__image"
                style={{ objectPosition: photo.position }}
              />
              <span className="gallery-card__wash" />
              <figcaption><small>0{index + 1}</small>{photo.caption}</figcaption>
            </motion.figure>
          ))}
        </div>
        <p className="gallery-credit">Фото: Instagram @v.rogy.drink.bar</p>
      </div>
    </section>
  );
}
