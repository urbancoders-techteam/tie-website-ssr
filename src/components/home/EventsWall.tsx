"use client";

import { useState } from "react";
import moment from "moment";
import SafeImage from "@/components/SafeImage";

export interface HomeEvent {
  title: string;
  description: string;
  image: string;
  date: string;
}

function toText(html: string) {
  return html ? html.replace(/<[^>]*>?/gm, "").trim() : "";
}

function EventCard({ data, index }: { data: HomeEvent; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const when = data.date ? moment(data.date, ["DD MMM YYYY", moment.ISO_8601]) : null;
  const valid = Boolean(when?.isValid());
  const text = toText(data.description);
  return (
    <article className="fx-event" data-tilt="4" style={{ ["--i" as string]: index }}>
      <div className="fx-event-photo">
        <SafeImage
          src={data.image}
          alt={data.title || "Event"}
          fill
          className="object-cover"
          sizes="(max-width: 767px) 85vw, (max-width: 1279px) 45vw, 400px"
        />
        {valid && when ? (
          <p className="fx-event-date">
            <b>{when.format("DD")}</b>
            <span>{when.format("MMM YYYY")}</span>
          </p>
        ) : null}
      </div>
      <div className="fx-event-body">
        <h3 className="fx-event-title">{data.title}</h3>
        {valid && when ? <p className="sr-only">{when.format("DD MMM YYYY")}</p> : null}
        <p className="fx-event-text" data-expanded={expanded || undefined}>
          {text}
        </p>
        {text.length > 180 && (
          <button
            type="button"
            className="fx-link fx-event-more"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "Show Less" : "Read More"} <span className="fx-arrow" aria-hidden>→</span>
          </button>
        )}
      </div>
      <span className="fx-event-glare" aria-hidden />
    </article>
  );
}

/**
 * Webinars and events as a photo wall whose columns drift at different
 * speeds while the section scrolls by (a single swipeable row on phones).
 */
export default function EventsWall({ events }: { events: HomeEvent[] }) {
  const columns: HomeEvent[][] = [[], [], []];
  events.forEach((event, i) => columns[i % 3].push(event));
  return (
    <div className="fx-events-wall" data-scroll>
      {columns.map((column, c) =>
        column.length ? (
          <div key={c} className="fx-events-col" data-col={c}>
            {column.map((event, i) => (
              <EventCard key={`${event.title}-${i}`} data={event} index={i * 3 + c} />
            ))}
          </div>
        ) : null,
      )}
    </div>
  );
}
