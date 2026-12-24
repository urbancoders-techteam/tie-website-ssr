import DestinationExplorer, { type Destination } from "./DestinationExplorer";
import {
  getAbroadFullPageCopy,
  getAbroadOverviewMediaSrc,
} from "@/constants/abroad/abroadFullPageRegistry";

const destinations = [
  { slug: "russia", name: "Russia", code: "RUS" },
  { slug: "georgia", name: "Georgia", code: "GEO" },
  { slug: "kazakhstan", name: "Kazakhstan", code: "KAZ" },
  { slug: "kyrgyzstan", name: "Kyrgyzstan", code: "KGZ" },
  { slug: "uzbekistan", name: "Uzbekistan", code: "UZB" },
] as const;

// Quick facts to surface per destination, in display order.
const factKinds = [
  { kind: "tuition", match: /tuition/i },
  { kind: "duration", match: /duration/i },
  { kind: "medium", match: /medium/i },
  { kind: "intake", match: /intake/i },
] as const;

/** "6 Years (5 academic + 1 internship)" → "6 Years"; "Sep (primary) · Feb" → "Sep · Feb" */
const tidy = (value: string) =>
  value
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();

function factsFor(slug: string): Destination["facts"] {
  const facts = getAbroadFullPageCopy(slug)?.quickFacts ?? [];
  return factKinds.flatMap(({ kind, match }) => {
    const fact = facts.find((item) => match.test(item.label));
    return fact ? [{ kind, label: fact.label, value: tidy(fact.value) }] : [];
  });
}

/** Server wrapper: gathers real quick facts so the client bundle stays small. */
export default function OtherDestinationsAbroad({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const items: Destination[] = destinations
    .filter((item) => item.slug !== currentSlug)
    .map((item) => ({
      ...item,
      image: getAbroadOverviewMediaSrc(item.slug) ?? "",
      facts: factsFor(item.slug),
    }));
  if (!items.length) return null;
  return <DestinationExplorer items={items} />;
}
