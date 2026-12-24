"use client";

import { useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import { FiArrowLeft, FiArrowRight, FiMapPin } from "react-icons/fi";
import UniversityImage from "@/components/university/UniversityImage";
import styles from "./StudentCityLife.module.css";

export type City = { city: string; img: string | StaticImageData };

export default function CityGallery({
  cities,
  country,
}: {
  cities: City[];
  country: string;
}) {
  const [selected, setSelected] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const current = cities[selected] ? selected : 0;
  const place = cities[current] ?? {
    city: country,
    img: "/images/photos4.jpg",
  };

  function choose(index: number) {
    const next = (index + cities.length) % cities.length;
    setSelected(next);
    const list = strip.current;
    const thumb = list?.children[next] as HTMLElement | undefined;
    if (list && thumb)
      list.scrollTo({
        left: thumb.offsetLeft - (list.clientWidth - thumb.offsetWidth) / 2,
      });
  }

  return (
    <div
      className={styles.gallery}
      role="group"
      aria-label={`Student cities in ${country}`}
    >
      <div key={place.city} className={styles.photo}>
        <UniversityImage
          src={place.img}
          sizes="(min-width:1280px) 660px, (min-width:960px) 53vw, 100vw"
          fallbackSrc="/images/photos4.jpg"
        />
      </div>
      <div className={styles.caption}>
        <div aria-live="polite" aria-atomic="true" className="min-w-0">
          {cities.length > 0 && (
            <div className={styles.counter}>
              <FiMapPin aria-hidden /> City{" "}
              {String(current + 1).padStart(2, "0")} of{" "}
              {String(cities.length).padStart(2, "0")}
            </div>
          )}
          <h3 key={place.city} className={styles.name}>
            {place.city}
          </h3>
        </div>
        {cities.length > 1 && (
          <div className={styles.arrows}>
            <button
              type="button"
              aria-label="Previous city"
              onClick={() => choose(current - 1)}
            >
              <FiArrowLeft aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next city"
              onClick={() => choose(current + 1)}
            >
              <FiArrowRight aria-hidden />
            </button>
          </div>
        )}
      </div>
      {cities.length > 1 && (
        <div ref={strip} className={styles.strip}>
          {cities.map(({ city, img }, i) => (
            <button
              key={city}
              type="button"
              aria-label={city}
              title={city}
              aria-pressed={i === current}
              onClick={() => choose(i)}
            >
              <UniversityImage src={img} sizes="90px" fallbackSrc={null} />
              <span aria-hidden>{i + 1}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
