"use client";

import { useRef } from "react";
import Link from "next/link";
import { MdAccessTime, MdChevronRight } from "react-icons/md";
import ContainerWrapper from "@/components/ContainerWrapper";
import SafeImage from "@/components/SafeImage";
import type { BlogPostHome } from "@/components/home/BlogsCarousel";
import SceneHeader from "./SceneHeader";
import { gsap, useScene, headReveal, enterAt } from "./motion";
import { ShelfButtons, ShelfProgress, useShelf } from "./Shelf";
import { ORDER } from "./chapters";

const ENTITIES: Record<string, string> = {
  nbsp: " ",
  amp: "&",
  quot: '"',
  apos: "'",
  lt: "<",
  gt: ">",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  ndash: "–",
  mdash: "—",
  hellip: "…",
};

/** The API sends HTML: drop the tags and turn entities such as &nbsp; back into characters. */
function stripHtml(html: string): string {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
      if (e[0] !== "#") return ENTITIES[e.toLowerCase()] ?? m;
      const code = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    })
    .replace(/\s+/g, " ")
    .trim();
}

function excerptFrom(html: string, maxWords = 22): string {
  const words = stripHtml(html).split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return words.join(" ");
  return `${words.slice(0, maxWords).join(" ")}…`;
}

/**
 * Reading shelf: the newest post leads as a wide feature, then one row of
 * covers you drag, swipe or page through, with a progress rail that shows
 * which posts are in view.
 */
export default function BlogsIndex({ posts }: { posts: BlogPostHome[] }) {
  const rootRef = useRef<HTMLElement>(null);
  const n = posts.length;
  const { shelfRef, thumbRef, range, page, dragProps, atStart, atEnd } = useShelf(n);

  useScene(
    rootRef,
    ORDER["blog-section"],
    ({ wide, root }) => {
      const q = gsap.utils.selector(root);
      headReveal(root, { scrollTrigger: enterAt(root, "top 78%") });
      const first = q("[data-post]").slice(0, wide ? 4 : 2) as HTMLElement[];
      const covers = first.map((p) => p.querySelector("[data-cover]")).filter(Boolean);
      gsap
        .timeline({ scrollTrigger: enterAt(shelfRef.current, "top 85%") })
        .from(first, { y: 70, opacity: 0, stagger: 0.09, duration: 1, ease: "power3.out" }, 0)
        .fromTo(
          covers,
          { clipPath: "inset(100% 0% 0% 0% round 20px)" },
          { clipPath: "inset(0% 0% 0% 0% round 20px)", stagger: 0.09, duration: 1.2, ease: "expo.out" },
          0.12,
        )
        .from(q("[data-progress]"), { opacity: 0, y: 16, duration: 0.8, ease: "power3.out" }, 0.45);
    },
    [n],
  );

  return (
    <div id="blog-section" data-tone="light" className="ody-scene">
      <section ref={rootRef} data-sheet className="relative isolate w-full overflow-hidden bg-white py-20 lg:py-28">
        <div aria-hidden className="ody-mosaic-bg absolute inset-0 -z-10" />
        {n > 0 ? (
          <>
            <ContainerWrapper>
              <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
                <SceneHeader eyebrow="BLOGS & NEWSLETTERS" title="Latest Insights on Studying Abroad" align="left" />
                <div data-reveal className="flex shrink-0 items-center justify-center gap-3 lg:justify-end">
                  <ShelfButtons page={page} atStart={atStart} atEnd={atEnd} label="posts" />
                  <Link
                    href="/blogs"
                    className="group inline-flex min-h-12 items-center gap-1 rounded-full border-2 border-[#00999E] px-6 py-2.5 text-sm font-bold text-[#007c80] transition hover:bg-[#00999E] hover:text-white sm:text-base"
                  >
                    View All
                    <MdChevronRight className="h-5 w-5 transition-[translate] group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </div>
              </div>
            </ContainerWrapper>

            <div
              ref={shelfRef}
              role="region"
              aria-label="Latest blog posts"
              className="ody-edge ody-shelf relative mt-10 grid auto-cols-[min(84vw,340px)] grid-flow-col gap-4 overflow-x-auto pb-12 pt-3 [scrollbar-width:none] max-lg:snap-x max-lg:snap-mandatory lg:mt-14 lg:auto-cols-[clamp(320px,25vw,380px)] lg:gap-6 [&::-webkit-scrollbar]:hidden"
              {...dragProps}
            >
              {posts.map((post, index) => {
                const href = post.slugUrl;
                const featured = index === 0 && n > 2;
                return (
                  <article key={`${href}-${index}`} data-post data-featured={featured ? "" : undefined} className="ody-post group snap-start">
                    <Link href={href} tabIndex={-1} aria-hidden draggable={false} data-cover className="ody-post-cover">
                      {featured ? (
                        // Covers carry lettering, so the tall feature frame shows the whole cover over a blurred fill.
                        <SafeImage src={post.image} alt="" fill draggable={false} className="ody-post-fill hidden object-cover lg:block" sizes="440px" />
                      ) : null}
                      <SafeImage
                        src={post.image}
                        alt={post.title}
                        fill
                        draggable={false}
                        className={featured ? "object-cover lg:object-contain" : "object-cover"}
                        sizes={featured ? "(max-width: 1023px) 84vw, 440px" : "(max-width: 1023px) 84vw, 380px"}
                      />
                    </Link>
                    <div className="ody-post-body flex min-w-0 flex-1 flex-col px-3 pb-2 pt-5 sm:px-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <p className="ody-post-cat">{post.category || "Blog"}</p>
                        <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.85rem] font-semibold text-[#26333f]">
                          <MdAccessTime aria-hidden className="h-4 w-4 text-[#00999e]" />
                          {post.readTime || (post.date ? post.date : "Read")}
                        </span>
                      </div>
                      <h3 className="ody-post-title mt-3 text-[1.15rem] font-black leading-snug tracking-tight text-[#0a0f16] lg:text-[1.25rem]">
                        <Link href={href} draggable={false} className="ody-underline">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[#26333f]">
                        {featured ? (
                          <>
                            <span className="lg:hidden">{excerptFrom(post.description)}</span>
                            <span className="hidden lg:inline">{excerptFrom(post.description, 44)}</span>
                          </>
                        ) : (
                          excerptFrom(post.description)
                        )}
                      </p>
                      <div className="mt-auto flex items-end justify-between gap-3 border-t border-[#0a0f16]/[0.07] pt-4">
                        <Link href={href} draggable={false} className="ody-post-more">
                          Read More <span aria-hidden>→</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <ContainerWrapper>
              <ShelfProgress range={range} count={n} thumbRef={thumbRef} className="-mt-4" />
            </ContainerWrapper>
          </>
        ) : (
          <div className="py-10 text-center">
            <p className="text-lg text-[#26333f]">No blogs or newsletters available at the moment.</p>
          </div>
        )}
      </section>
    </div>
  );
}
