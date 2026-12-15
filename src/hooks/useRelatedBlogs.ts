import { useEffect, useState } from "react";
import { fetchBlogsWebPaginated } from "@/lib/blog/fetch";
import { blogHref, mapApiBlogToPost } from "@/lib/blog/map";
import type { BlogPostHome } from "@/components/home/BlogsCarousel";

export function useRelatedBlogs(search: string) {
  const [posts, setPosts] = useState<BlogPostHome[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    setPosts([]);
    fetchBlogsWebPaginated({ search, limit: 12 })
      .then((result) => {
        if (!active) return;
        setPosts(
          result.blogs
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
            .filter((post) => post.image),
        );
      })
      .catch(() => {
        if (active) setPosts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [search]);
  return { posts, loading };
}
