import { fetchEvents } from "@/components/home/Webinar";
import EventsReel from "./EventsReel";

/** Server: events are fetched with the page (ISR), the reel animates on the client. */
export default async function EventsScene() {
  const events = await fetchEvents();
  return <EventsReel events={events} />;
}
