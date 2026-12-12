/* eslint-disable @typescript-eslint/no-explicit-any */
// app/components/WebinarEvent.tsx (Server Component)

import ContainerWrapper from "../ContainerWrapper";
import HeadingTypography from "../Heading";
import { baseUrl } from "@/utils/config";
import WebinarSlider from "../slider/WebinarSlider";
import { formatDate } from "@/utils/methods";
import EventActions from "./EventActions";

interface EventData {
  title: string;
  description: string;
  image: string;
  date: string;
}

/** Match home page ISR (`revalidate = 300`). Avoid `cache: "no-store"` so `/` can prerender. */
const EVENT_FETCH_REVALIDATE_SECONDS = 300;

const fetchEvents = async (): Promise<EventData[]> => {
  if (!baseUrl) return [];
  try {
    const res = await fetch(`${baseUrl}event/web`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // event.image may be a pre-signed S3 URL; keep ISR window short enough to refresh.
      next: { revalidate: EVENT_FETCH_REVALIDATE_SECONDS },
    });

    if (!res.ok) throw new Error(`Events request failed: ${res.status}`);
    const json = await res.json();
    return (json?.data || [])?.map((item: any) => ({
      title: item.title,
      description: item.description,
      image: item.image,
      date: formatDate(item.date),
    }));
  } catch (error) {
    console.warn("Home events are currently unavailable.", error);
    return [];
  }
};

export default async function WebinarEvent({ showHeading = true, showBrochure = false }: { showHeading?: boolean; showBrochure?: boolean }) {
  const eventData = await fetchEvents();

  return (
    <section className="bg-[#effdff] py-8 md:py-10 w-full overflow-hidden">
      <ContainerWrapper>
        {showHeading && (
          <div className="mb-10">
            <HeadingTypography content="Webinar & Events" textAlign="center" />
          </div>
        )}

        {eventData.length > 0 ? (
          <WebinarSlider eventData={eventData} />
        ) : (
          <div className="text-center py-6">
            <p className="text-gray-600 text-lg">
              No Events are available at the moment..!
            </p>
          </div>
        )}
        <EventActions showBrochure={showBrochure} />
      </ContainerWrapper>
    </section>
  );
}
