"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import ContainerWrapper from "@/components/ContainerWrapper";
import BlogsCarousel, { type BlogPostHome } from "@/components/home/BlogsCarousel";
import { fetchBlogsWebPaginated } from "@/lib/blog/fetch";
import { blogHref, mapApiBlogToPost } from "@/lib/blog/map";
export default function RelatedBlogsAbroad({country}:{country:string}) {
 const [posts,setPosts]=useState<BlogPostHome[]>([]); const [loading,setLoading]=useState(true);
 useEffect(()=>{let active=true;setLoading(true);setPosts([]);fetchBlogsWebPaginated({search:country,limit:12}).then(result=>{if(!active)return;setPosts(result.blogs.map((blog,i)=>{const post=mapApiBlogToPost(blog,i);return {title:post.title,description:blog.description,image:post.image||"",slugUrl:blogHref(blog.slugUrl),date:post.date,category:post.category,readTime:post.readTime};}).filter(post=>post.image));}).catch(()=>{if(active)setPosts([]);}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[country]);
 return <section id="related-blogs" aria-labelledby="related-blogs-heading" className="bg-white py-14 md:py-20"><ContainerWrapper><div className="mx-auto max-w-7xl"><h2 id="related-blogs-heading" className="text-3xl font-bold text-[#102941] md:text-4xl">Related <span className="text-[#00999e]">Blogs</span></h2><div className="mt-5 h-1 w-14 rounded bg-[#00999e]"/><p className="mt-5 text-[#52657a]">Explore articles about studying MBBS in {country}.</p>{posts.length>0?<BlogsCarousel posts={posts}/>:<p className="mt-8 text-[#52657a]">{loading?"Loading articles…":"No related articles available yet."} <Link href="/blogs" className="font-semibold text-[#008b90] underline">Explore all blogs</Link></p>}</div></ContainerWrapper></section>;
}
