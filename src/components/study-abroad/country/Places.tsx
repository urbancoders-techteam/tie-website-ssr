import type { StaticImageData } from "next/image";
import ModalTrigger from "@/components/ModalTrigger";
import UniversityImage from "@/components/university/UniversityImage";

type City = { city: string; img: string | StaticImageData };

type PlacesProps = {
  id: string;
  title: string;
  cities: City[];
};

function CityTile({ city, img, large }: City & { large?: boolean }) {
  return (
    <article className={`relative isolate flex overflow-hidden rounded-[1.35rem] bg-[#103541] ${large ? "min-h-72 sm:min-h-80" : "min-h-44"}`}>
      <UniversityImage src={img} sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} fallbackSrc={null} />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#071f31]/85 via-[#071f31]/15 to-transparent" />
      <h3 className="relative mt-auto p-5 text-[1.3125rem] font-bold leading-snug text-white">{city}</h3>
    </article>
  );
}

export default function Places({ id, title, cities }: PlacesProps) {
  const [lead, ...rest] = cities;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-36 bg-white py-8 text-[#102941] md:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <header className="max-w-2xl">
            <p className="flex items-center gap-3 type-eyebrow text-primary-button">
              <span aria-hidden className="h-px w-8 bg-current" />
              Where students live
            </p>
            <h2 id={`${id}-heading`} className="mt-3 type-section-title">{title}</h2>
          </header>
          <ModalTrigger className="w-fit shrink-0 text-white" aria-label="Register now" />
        </div>
        {lead ? (
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <li className="sm:col-span-2 lg:row-span-2">
              <CityTile city={lead.city} img={lead.img} large />
            </li>
            {rest.map((city) => (
              <li key={city.city}>
                <CityTile city={city.city} img={city.img} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
