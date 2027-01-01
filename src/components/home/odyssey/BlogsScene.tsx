import { fetchHomeBlogs } from "@/components/home/Blogs";
import BlogsIndex from "./BlogsIndex";

/** Server: posts are fetched with the page (ISR), the index animates on the client. */
export default async function BlogsScene() {
  const posts = await fetchHomeBlogs();
  return <BlogsIndex posts={posts} />;
}
