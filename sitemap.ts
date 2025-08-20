import { getBlogPosts } from "@/app/lib/blog";
import { MetadataRoute } from "next";
import { BlogPost } from "@/app/lib/definitions";

function getRoutes() {
  return ["", "/", "/blog", "/offers"];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://example.com";

  // Get all blog posts
  const posts = await getBlogPosts();

  // Create sitemap entries for blog posts
  const blogEntries = posts.map((post: BlogPost) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated_at),
  }));

  // Add other important pages
  const routes = getRoutes().map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  return [...routes, ...blogEntries];
}
