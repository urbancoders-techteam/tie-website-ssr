"use client";

import Link from "next/link";
import { MdChevronRight } from "react-icons/md";
import { useRelatedBlogs } from "@/hooks/useRelatedBlogs";
import BlogsCarousel from "@/components/home/BlogsCarousel";

const TEAL = "#00999E";
const TITLE = "#0B162C";

type Props = {
  id: string;
  titleId?: string;
  /** Kept for call-site compatibility; section uses the home blogs header. */
  label?: string;
  search: string;
  description?: string;
  emptyDescription?: string;
  className?: string;
  heading?: string;
};

export default function RelatedBlogsSection({
  id,
  titleId = `${id}-title`,
  search,
  emptyDescription = "No blogs or newsletters available at the moment.",
  className = "",
  heading = "Latest Insights on Studying Abroad",
}: Props) {
  const { posts, loading } = useRelatedBlogs(search);
  const visiblePosts = posts.filter((post) => post.image);

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`scroll-mt-36 w-full bg-white py-8 md:py-10 ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {loading ? (
          <p className="py-10 text-center text-lg text-slate-600" role="status">
            Loading articles…
          </p>
        ) : visiblePosts.length > 0 ? (
          <>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
              <div className="max-w-3xl">
                <p
                  className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.28em] sm:text-xs lg:text-left"
                  style={{ color: TEAL }}
                >
                  <span className="opacity-70" aria-hidden>
                    —
                  </span>{" "}
                  BLOGS & NEWSLETTERS{" "}
                  <span className="opacity-70" aria-hidden>
                    —
                  </span>
                </p>
                <h2
                  id={titleId}
                  className="mt-3 text-balance text-center text-2xl font-bold leading-tight sm:text-3xl md:text-[1.85rem] lg:text-left lg:text-[2rem]"
                  style={{ color: TITLE }}
                >
                  {heading}
                </h2>
              </div>
              <div className="flex justify-center lg:justify-end lg:shrink-0">
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-0.5 rounded-lg border-2 px-5 py-2.5 text-sm font-semibold transition hover:bg-[#00999E]/5 sm:text-base"
                  style={{ borderColor: TEAL, color: TEAL }}
                >
                  View All
                  <MdChevronRight className="h-5 w-5" aria-hidden />
                </Link>
              </div>
            </div>

            <BlogsCarousel posts={visiblePosts} />
          </>
        ) : (
          <div className="py-10 text-center">
            <p className="text-lg text-slate-600">{emptyDescription}</p>
            <Link
              href="/blogs"
              className="mt-4 inline-flex items-center gap-0.5 text-sm font-semibold transition hover:opacity-80"
              style={{ color: TEAL }}
            >
              Explore all blogs
              <MdChevronRight className="h-5 w-5" aria-hidden />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
