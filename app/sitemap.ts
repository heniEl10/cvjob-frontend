import { MetadataRoute } from "next";
import { getBlogPosts } from "@/app/lib/blog";
import { fetchJobs } from "@/app/lib/data";
import { JobPosting } from "@/app/lib/definitions";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://cvjob.online";
  const blogPosts = await getBlogPosts();
  const jobPosts: JobPosting[] = await fetchJobs();

  const blogPostUrls = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated_at),
    changeFrequency: "daily",
    priority: 0.9,
  }));

  const jobPostUrls = jobPosts.map((post) => ({
    url: `${baseUrl}/offers?jobId=${post.id}`,
    lastModified: new Date(post.created_on as string),
    changeFrequency: "daily",
    priority: 0.9,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/offers`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },

    ...(blogPostUrls as any),
    ...(jobPostUrls as any),
  ];
}
