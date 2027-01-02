import ContainerWrapper from "../ContainerWrapper";
import Link from "next/link";
import { MdChevronRight } from "react-icons/md";
import SafeImage from "@/components/SafeImage";
import { fetchBlogsWeb } from "@/lib/blog/fetch";
import { blogHref, mapApiBlogToPost } from "@/lib/blog/map";
import type { BlogPostHome } from "./BlogsCarousel";

/** Rows in the index beside the featured story; the rest follow in a strip. */
const LIST_SIZE = 5;

function stripHtml(html: string): string {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function excerptFrom(html: string, maxWords = 22): string {
  const plain = stripHtml(html);
  const words = plain.split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return plain;
  return `${words.slice(0, maxWords).join(" ")}…`;
}

async function fetchHomeBlogs(): Promise<BlogPostHome[]> {
  const blogs = await fetchBlogsWeb();
  return blogs
    .map((blog, index) => {
      const post = mapApiBlogToPost(blog, index);
      return {
        title: post.title,
        description: blog.description,
        image: post.image || "",
        slugUrl: blogHref(blog.slugUrl),
        date: post.date,
        category: post.category,
        readTime: post.readTime,
      };
    })
    .filter((post) => post.image);
}

function Meta({ post }: { post: BlogPostHome }) {
  return (
    <p className="fx-blog-meta">
      <span>{post.category || "Blog"}</span>
      <i aria-hidden />
      <span>{post.readTime || (post.date ? post.date : "Read")}</span>
    </p>
  );
}

/**
 * Blogs as an editorial page: one featured story, an index of the next ones
 * (pointing at a row floats its cover beside the cursor), and the rest in a
 * swipeable strip.
 */
export default async function Blogs() {
  const posts = await fetchHomeBlogs();
  const [featured, ...others] = posts;
  const list = others.slice(0, LIST_SIZE);
  const more = others.slice(LIST_SIZE);

  return (
    <section className="fx-section fx-blogs" aria-labelledby="home-blogs-title">
      <ContainerWrapper>
        {featured ? (
          <>
            <header className="fx-blogs-head">
              <div>
                <p className="fx-eyebrow" data-reveal="rise">
                  BLOGS &amp; NEWSLETTERS
                </p>
                <h2 id="home-blogs-title" className="fx-title mt-4" data-reveal="head">
                  <span className="block">Latest Insights on Studying Abroad</span>
                </h2>
              </div>
              <Link href="/blogs" className="fx-btn fx-btn--ghost" data-magnetic>
                View All
                <MdChevronRight className="fx-arrow h-5 w-5" aria-hidden />
              </Link>
            </header>

            <div className="fx-blogs-grid">
              <article className="fx-blog-feature" data-reveal="rise">
                <Link href={featured.slugUrl} className="fx-blog-feature-photo" tabIndex={-1} aria-hidden>
                  {/* A soft, blurred copy fills the frame when it is taller than the image */}
                  <span className="fx-blog-feature-fill">
                    <SafeImage
                      src={featured.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 1023px) 100vw, 640px"
                    />
                  </span>
                  <SafeImage
                    src={featured.image}
                    alt=""
                    fill
                    className="fx-blog-feature-img object-cover"
                    sizes="(max-width: 1023px) 100vw, 640px"
                  />
                </Link>
                <div className="fx-blog-feature-body">
                  <Meta post={featured} />
                  <h3 className="fx-blog-feature-title">
                    <Link href={featured.slugUrl}>{featured.title}</Link>
                  </h3>
                  <p className="fx-blog-excerpt">{excerptFrom(featured.description, 34)}</p>
                  <Link href={featured.slugUrl} className="fx-link">
                    Read More <span className="fx-arrow" aria-hidden>→</span>
                  </Link>
                </div>
              </article>

              {list.length > 0 && (
                <ol className="fx-blog-index" data-pointer-scope data-reveal="stagger">
                  {list.map((post, i) => (
                    <li key={`${post.slugUrl}-${i}`} className="fx-blog-row" style={{ ["--i" as string]: i }}>
                      <span className="fx-blog-num" aria-hidden>
                        {String(i + 2).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <Meta post={post} />
                        <h3 className="fx-blog-row-title">
                          <Link href={post.slugUrl}>{post.title}</Link>
                        </h3>
                        <p className="fx-blog-excerpt fx-blog-excerpt--row">{excerptFrom(post.description, 18)}</p>
                      </div>
                      <span className="fx-blog-go" aria-hidden>
                        →
                      </span>
                      <span className="fx-blog-peek" aria-hidden>
                        <SafeImage src={post.image} alt="" fill className="object-cover" sizes="220px" />
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>

            {more.length > 0 && (
              <div className="fx-blog-strip" role="region" aria-label="More blog posts" tabIndex={0}>
                {more.map((post, i) => (
                  <article key={`${post.slugUrl}-${i}`} className="fx-blog-card">
                    <Link href={post.slugUrl} className="fx-blog-card-photo" tabIndex={-1} aria-hidden>
                      <SafeImage src={post.image} alt="" fill className="object-cover" sizes="300px" />
                    </Link>
                    <Meta post={post} />
                    <h3 className="fx-blog-card-title">
                      <Link href={post.slugUrl}>{post.title}</Link>
                    </h3>
                  </article>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="fx-blogs-empty">
            <p>No blogs or newsletters available at the moment.</p>
          </div>
        )}
      </ContainerWrapper>
    </section>
  );
}
