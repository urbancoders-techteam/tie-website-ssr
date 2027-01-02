import Link from "next/link";
import type { CSSProperties } from "react";
import { LuArrowUpRight, LuBookOpen } from "react-icons/lu";
import styles from "./GuideResources.module.css";

/** Curated reading list linking to related blog guides. */
export default function GuideResources({
  id,
  title,
  intro,
  links,
}: {
  id: string;
  title: string;
  intro: string;
  links: readonly { title: string; href: string }[];
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-36 bg-white pt-8 text-[#102941] md:pt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="flex items-center gap-3 type-eyebrow text-primary-button">
          <span aria-hidden className="h-px w-8 bg-current" />
          Keep reading
        </p>
        <h2 id={`${id}-title`} className="mt-3 type-section-title">
          {title}
        </h2>
        <p className="type-section-copy mt-3 text-[#455e70]">{intro}</p>
        <ul className={styles.grid}>
          {links.map((link, index) => (
            <li key={link.href} style={{ "--i": index } as CSSProperties}>
              <Link href={link.href} className={styles.card}>
                <span aria-hidden className={styles.icon}>
                  <LuBookOpen />
                </span>
                <span className={styles.kicker}>
                  Guide {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.title}>{link.title}</span>
                <span className={styles.more}>
                  Read the guide
                  <span aria-hidden className={styles.arrow}>
                    <LuArrowUpRight />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
