"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiBookOpen } from "react-icons/fi";
import { useRelatedBlogs } from "@/hooks/useRelatedBlogs";
import { excerptFrom } from "@/lib/blog/map";

export default function StudyAbroadBlogs({
  university,
}: {
  university: string;
}) {
  const { posts, loading } = useRelatedBlogs(university);
  const [lead, ...more] = posts;

  return (
    <section
      id="blogs"
      aria-labelledby="related-blogs-title"
      className="scroll-mt-36 bg-white py-10 text-[#102941] md:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-y border-[#c5dad6] py-6 sm:py-8">
          <div className="min-w-0 max-w-2xl">
            <p className="flex items-center gap-2 text-sm font-semibold text-primary-button">
              <FiBookOpen aria-hidden className="shrink-0 text-icon-accent" /> {university}
            </p>
            <h2
              id="related-blogs-title"
              className="mt-2 text-3xl font-bold tracking-tight md:text-[40px]"
            >
              Related blogs
            </h2>
            <p className="mt-2 leading-relaxed text-[#48636c]" role="status">
              {loading
                ? "Loading articles…"
                : lead
                  ? "Explore articles about courses, universities and student life."
                  : "No articles for this university yet. Browse the blog for study abroad guides and student stories."}
            </p>
          </div>
          <Link
            href="/blogs"
            className="inline-flex min-h-11 items-center gap-3 rounded-full bg-primary-button px-5 py-2.5 font-bold text-white hover:bg-primary-button-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-button-hover"
          >
            Explore all blogs <FiArrowRight aria-hidden />
          </Link>
        </header>

        {lead && (
          <div
            className={`mt-7 grid items-start gap-8 ${more.length ? "lg:grid-cols-[1.25fr_1fr]" : "max-w-4xl"}`}
          >
            <article>
              <Link
                href={lead.slugUrl}
                className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-button-hover"
              >
                {lead.image && (
                  <div className="relative mb-4 aspect-[5/2] overflow-hidden rounded-xl bg-[#edf5f2]">
                    <Image
                      src={lead.image}
                      alt=""
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                {lead.date && (
                  <time className="text-sm text-[#526777]">{lead.date}</time>
                )}
                <h3 className="mt-1 text-2xl font-bold leading-tight [overflow-wrap:anywhere] group-hover:text-primary-button-hover md:text-3xl">
                  {lead.title}
                </h3>
                {lead.description && (
                  <p className="mt-2 max-w-prose leading-relaxed text-[#49626b] [overflow-wrap:anywhere]">
                    {excerptFrom(lead.description, 22)}
                  </p>
                )}
                <span className="mt-3 inline-flex items-center gap-2 font-semibold text-primary-button">
                  Read article <FiArrowRight aria-hidden className="text-icon-accent" />
                </span>
              </Link>
            </article>
            {more.length > 0 && (
              <ul className="divide-y divide-[#c5dad6] border-y border-[#c5dad6]">
                {more.map((post, index) => (
                  <li key={post.slugUrl + index}>
                    <Link
                      href={post.slugUrl}
                      className="group flex items-center gap-4 py-4 focus-visible:outline-2 focus-visible:outline-primary-button-hover"
                    >
                      {post.image && (
                        <span className="relative size-16 shrink-0 overflow-hidden rounded-md bg-[#edf5f2]">
                          <Image
                            src={post.image}
                            alt=""
                            fill
                            sizes="64px"
                            unoptimized
                            className="object-cover"
                          />
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        {post.date && (
                          <time className="text-xs text-[#526777]">
                            {post.date}
                          </time>
                        )}
                        <h3 className="text-lg font-bold leading-snug [overflow-wrap:anywhere] group-hover:text-primary-button-hover">
                          {post.title}
                        </h3>
                        {post.description && (
                          <p className="mt-1 text-sm leading-relaxed text-[#49626b] [overflow-wrap:anywhere]">
                            {excerptFrom(post.description, 22)}
                          </p>
                        )}
                      </div>
                      <FiArrowRight
                        aria-hidden
                        className="shrink-0 text-icon-accent"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
