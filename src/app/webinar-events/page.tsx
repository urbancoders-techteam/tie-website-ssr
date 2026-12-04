import type { Metadata } from "next";
import WebinarEvent from "@/components/home/Webinar";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Webinar & Events | Taksheela Institute of Education",
  description:
    "Explore webinars and events from Taksheela Institute of Education and get in touch for help registering.",
};

export default function WebinarEventsPage() {
  return (
    <main>
      <div className="bg-[#0f2744] px-4 py-7 text-center text-white sm:py-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#69ded6]">
          Learn with Taksheela
        </p>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">
          Webinar &amp; Events
        </h1>
      </div>
      <WebinarEvent showHeading={false} />
    </main>
  );
}
