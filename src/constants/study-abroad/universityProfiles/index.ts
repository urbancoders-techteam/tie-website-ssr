import type { StudyUniversityContent } from "./types";
import { POLITECNICO_DI_MILANO } from "./politecnicoDiMilano";
import { SAPIENZA_UNIVERSITY_OF_ROME } from "./sapienzaUniversityOfRome";
import { UNIVERSITY_OF_BARI } from "./universityOfBari";
import { UNIVERSITY_OF_BOLOGNA } from "./universityOfBologna";
import { UNIVERSITY_OF_CATANIA } from "./universityOfCatania";
import { UNIVERSITY_OF_FLORENCE } from "./universityOfFlorence";
import { UNIVERSITY_OF_GENOA } from "./universityOfGenoa";
import { UNIVERSITY_OF_MILAN } from "./universityOfMilan";
import { UNIVERSITY_OF_MILANO_BICOCCA } from "./universityOfMilanoBicocca";
import { UNIVERSITY_OF_PADUA } from "./universityOfPadua";
import { UNIVERSITY_OF_PARMA } from "./universityOfParma";
import { UNIVERSITY_OF_PAVIA } from "./universityOfPavia";
import { UNIVERSITY_OF_PISA } from "./universityOfPisa";
import { UNIVERSITY_OF_ROME_TOR_VERGATA } from "./universityOfRomeTorVergata";
import { UNIVERSITY_OF_SALERNO } from "./universityOfSalerno";
import { UNIVERSITY_OF_SIENA } from "./universityOfSiena";
import { UNIVERSITY_OF_TRENTO } from "./universityOfTrento";
import { UNIVERSITY_OF_TURIN } from "./universityOfTurin";
import { UNIVERSITY_OF_VERONA } from "./universityOfVerona";

export type { StudyUniversityContent } from "./types";

/**
 * Study-abroad university pages with real content. A profile whose slug matches
 * a university already in the country's directory replaces that page's generic
 * copy; any other profile is added to the country's directory as a new page.
 */
const PROFILES: readonly StudyUniversityContent[] = [
  UNIVERSITY_OF_VERONA,
  UNIVERSITY_OF_TURIN,
  UNIVERSITY_OF_TRENTO,
  UNIVERSITY_OF_SIENA,
  UNIVERSITY_OF_SALERNO,
  UNIVERSITY_OF_ROME_TOR_VERGATA,
  UNIVERSITY_OF_PISA,
  UNIVERSITY_OF_PAVIA,
  UNIVERSITY_OF_PARMA,
  UNIVERSITY_OF_PADUA,
  UNIVERSITY_OF_MILANO_BICOCCA,
  UNIVERSITY_OF_MILAN,
  UNIVERSITY_OF_GENOA,
  UNIVERSITY_OF_FLORENCE,
  UNIVERSITY_OF_CATANIA,
  UNIVERSITY_OF_BOLOGNA,
  UNIVERSITY_OF_BARI,
  SAPIENZA_UNIVERSITY_OF_ROME,
  POLITECNICO_DI_MILANO,
];

const key = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

export function getStudyUniversityProfiles(countrySlug: string) {
  return PROFILES.filter(
    (profile) => key(profile.countrySlug) === key(countrySlug),
  );
}

export function getStudyUniversityContent(countrySlug: string, slug: string) {
  return getStudyUniversityProfiles(countrySlug).find(
    (profile) => profile.slug === slug,
  );
}
