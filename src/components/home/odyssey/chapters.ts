/** Homepage chapters, in page order. Labels reuse each section's own eyebrow text. */
export const CHAPTERS = [
  { id: "home-hero", label: "Home" },
  { id: "home-testimonials", label: "Triumph Tales" },
  { id: "home-services", label: "Our Services" },
  { id: "home-study-abroad", label: "Study Abroad" },
  { id: "home-mbbs", label: "Medical Education Abroad" },
  { id: "home-study-india", label: "For SAARC Students" },
  { id: "home-test-prep", label: "Test Preparation Coaching" },
  { id: "home-why-taksheela", label: "The Taksheela Difference" },
  { id: "home-events", label: "Webinar & Events" },
  { id: "blog-section", label: "Blogs & Newsletters" },
  { id: "home-faq", label: "Got Questions?" },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];

/** Scene order used for ScrollTrigger refresh priority. */
export const ORDER: Record<ChapterId, number> = Object.fromEntries(
  CHAPTERS.map((c, i) => [c.id, i]),
) as Record<ChapterId, number>;
