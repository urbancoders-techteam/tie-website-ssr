"use client";

import RelatedBlogsSection from "@/components/RelatedBlogsSection";

export default function StudyAbroadBlogs({
  university,
}: {
  university: string;
}) {
  return (
    <RelatedBlogsSection
      id="blogs"
      titleId="related-blogs-title"
      label={university}
      search={university}
      emptyDescription="No articles for this university yet. Browse the blog for study abroad guides and student stories."
    />
  );
}
