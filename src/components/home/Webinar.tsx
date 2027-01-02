/* eslint-disable @typescript-eslint/no-explicit-any */
// app/components/WebinarEvent.tsx (Server Component)

import ContainerWrapper from "../ContainerWrapper";
import HeadingTypography from "../Heading";
import { baseUrl } from "@/utils/config";
import WebinarSlider from "../slider/WebinarSlider";
import { formatDate } from "@/utils/methods";
import { toStableMediaUrl } from "@/utils/mediaUrl";
import EventActions from "./EventActions";
import EventsWall from "./EventsWall";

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
      // Images are normalized to stable public S3 URLs (signatures stripped).
      next: { revalidate: EVENT_FETCH_REVALIDATE_SECONDS },
    });

    if (!res.ok) throw new Error(`Events request failed: ${res.status}`);
    const json = await res.json();
    return (json?.data || [])
      ?.map((item: any) => {
        const image = toStableMediaUrl(item.image) ?? "";
        return {
          title: item.title,
          description: item.description,
          image,
          date: formatDate(item.date),
        };
      })
      .filter((item: EventData) => Boolean(item.image));
  } catch (error) {
    console.warn("Home events are currently unavailable.", error);
    return [];
  }
};

export default async function WebinarEvent({
  showHeading = true,
  showBrochure = false,
  variant = "default",
}: {
  showHeading?: boolean;
  showBrochure?: boolean;
  /** "home" is the homepage's own presentation; other pages keep the default. */
  variant?: "default" | "home";
}) {
  const eventData = await fetchEvents();

  if (variant === "home") {
    return (
      <section className="fx-section fx-events" aria-labelledby="home-events-title">
        <ContainerWrapper>
          {showHeading && (
            <header className="fx-events-head">
              <h2 id="home-events-title" className="fx-title" data-reveal="head">
                <span className="block">Webinar &amp; Events</span>
              </h2>
            </header>
          )}
          {eventData.length > 0 ? (
            <EventsWall events={eventData} />
          ) : (
            <div className="fx-events-empty">
              <p>No Events are available at the moment..!</p>
            </div>
          )}
          <div data-reveal="rise">
            <EventActions showBrochure={showBrochure} />
          </div>
        </ContainerWrapper>
      </section>
    );
  }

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
