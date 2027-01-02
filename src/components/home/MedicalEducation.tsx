import Image from "next/image";
import Link from "next/link";
import ContainerWrapper from "../ContainerWrapper";
import { medicalEducationAbroad } from "@/constants/home";

type Country = (typeof medicalEducationAbroad.countries)[number];

/** The detail line is a "·"-separated list; each part becomes its own chip. */
function DetailChips({ detail }: { detail: string }) {
  const parts = detail.split("·").map((part) => part.trim()).filter(Boolean);
  return (
    <ul className="fx-mbbs-chips">
      {parts.map((part) => (
        <li key={part}>{part}</li>
      ))}
    </ul>
  );
}

function CountryRow({ country, index }: { country: Country; index: number }) {
  return (
    <li className="fx-mbbs-row" style={{ ["--i" as string]: index }}>
      <span className="fx-mbbs-flag">
        <Image
          src={country.flag}
          alt={`${country.name} flag`}
          width={56}
          height={40}
          className="h-full w-full object-cover"
        />
      </span>
      <div className="fx-mbbs-name">
        <h3>{country.name}</h3>
        <span className="fx-mbbs-badge" data-tone={country.badgeTone}>
          {country.badge}
        </span>
      </div>
      <DetailChips detail={country.detail} />
    </li>
  );
}

/**
 * MBBS abroad as a comparison board: five countries, each with its facts
 * laid out side by side, beside a photo frame that drifts with the scroll.
 * The watermark slides sideways as the section passes.
 */
export default function MedicalEducation() {
  const data = medicalEducationAbroad;

  return (
    <section className="fx-section fx-mbbs" aria-labelledby="home-mbbs-title" data-scroll>
      <p className="fx-mbbs-watermark" aria-hidden>
        {data.watermark}
      </p>
      <ContainerWrapper className="fx-mbbs-grid">
        <div className="fx-mbbs-side">
          <p className="fx-eyebrow" data-reveal="rise">
            {data.eyebrow}
          </p>
          <h2 id="home-mbbs-title" className="fx-title mt-4" data-reveal="head">
            <span className="block">{data.title}</span>
          </h2>
          <p className="fx-lede mt-5" data-reveal="rise" style={{ ["--d" as string]: 120 }}>
            {data.description}
          </p>
          <div className="fx-mbbs-photo" data-reveal="wipe">
            <div>
              <Image
                src={data.heroImage}
                alt="Medical education — anatomy and clinical learning"
                fill
                sizes="(max-width: 1023px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="fx-mbbs-board">
          <ol className="fx-mbbs-list" data-reveal="stagger">
            {data.countries.map((country, i) => (
              <CountryRow key={country.id} country={country} index={i} />
            ))}
          </ol>
          <div className="fx-mbbs-ctas" data-reveal="rise">
            <Link href={data.primaryCta.href} className="fx-btn fx-btn--navy" data-magnetic>
              {data.primaryCta.label}
            </Link>
            <Link href={data.secondaryCta.href} className="fx-btn fx-btn--ghost" data-magnetic>
              {data.secondaryCta.label}
            </Link>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
