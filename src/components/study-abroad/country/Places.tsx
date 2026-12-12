import type { StaticImageData } from "next/image";
import { FiMapPin } from "react-icons/fi";
import ModalTrigger from "@/components/ModalTrigger";
import UniversityDirectory from "@/components/university/UniversityDirectory";
import UniversityImage from "@/components/university/UniversityImage";

type PlacesProps = {
  id: string;
  title: string;
  cities: { city: string; img: string | StaticImageData }[];
};

export default function Places({ id, title, cities }: PlacesProps) {
  return (
    <UniversityDirectory
      id={id}
      title={title}
      action={<ModalTrigger className="text-white" aria-label="Register now" />}
    >
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cities.map(({ city, img }) => (
          <li key={city} className="flex items-center gap-4 rounded-xl border border-[#c9deda] bg-white p-3">
            <span aria-hidden className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#d8ede7] text-[#28716d]">
              <FiMapPin size={24} />
              <UniversityImage src={img} sizes="64px" fallbackSrc={null} />
            </span>
            <span className="text-lg font-bold">{city}</span>
          </li>
        ))}
      </ul>
    </UniversityDirectory>
  );
}
