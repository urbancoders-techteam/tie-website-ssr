"use client";

import RelatedBlogsSection from "@/components/RelatedBlogsSection";

export default function RelatedBlogsAbroad({ country }: { country: string }) {
  return (
    <RelatedBlogsSection
      id="related-blogs"
      titleId="related-blogs-heading"
      label={country}
      search={country}
      description={`Explore articles about studying MBBS in ${country}, including universities, fees and student life.`}
      emptyDescription={`No related articles available yet for ${country}. Browse the blog for MBBS abroad guides and student stories.`}
    />
  );
}
