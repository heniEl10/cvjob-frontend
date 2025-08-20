import { getBlogPostBySlug, getBlogPosts } from "@/app/lib/blog";
import { BlogPost } from "@/app/lib/definitions";
import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import { BlogPosting } from "schema-dts";
import Link from "next/link";
import { Calendar, Clock, Tags, ChevronLeft, User } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const post: BlogPost = await getBlogPostBySlug(params.slug);
  return {
    title: post.title,
    description: post.content.substring(0, 160),
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post: BlogPost = await getBlogPostBySlug(params.slug);

  return (
    <div className="min-h-screen">
      <JsonLd<BlogPosting>
        item={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          image: post.thumbnail || undefined,
          datePublished: post.created_at,
          dateModified: post.updated_at,
          author: {
            "@type": "Person",
            name: post.author,
          },
        }}
      />
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          <aside className="w-full lg:w-1/4">
            <Link
              href="/blog"
              className="inline-flex items-center mb-8 font-semibold hover:text-primary-800 transition duration-300 group"
            >
              <ChevronLeft className="mr-2 transition-transform group-hover:-translate-x-1" />
              Retour au blog
            </Link>
            <div className="bg-white rounded-xl shadow-lg p-6 backdrop-blur-sm bg-opacity-60 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary-300 to-orange-300 flex items-center justify-center text-white text-3xl font-bold mr-4 shadow-md">
                  {post.author
                    .split(" ")
                    .map((name) => name[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-gray-800 font-semibold text-xl">
                    {post.author}
                  </p>
                  <p className="text-primary-800 text-sm flex items-center">
                    <User size={14} className="mr-1" />
                    Auteur
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-gray-600 text-sm flex items-center">
                  <Calendar className="mr-2 text-primary-800" size={16} />
                  Publié le{" "}
                  {new Date(post.created_at).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
                <div className="text-gray-600 text-sm flex items-center">
                  <Clock className="mr-2 text-primary-800" size={16} />
                  Mis à jour le{" "}
                  {new Date(post.updated_at).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
              </div>
            </div>
          </aside>
          <main className="w-full lg:w-3/4">
            <div className="bg-white rounded-xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
              {post.thumbnail && (
                <div className="relative h-[400px] overflow-hidden">
                  <Image
                    src={post.thumbnail.replace("http://", "https://")}
                    alt={post.title}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-500 hover:scale-110"
                  />
                </div>
              )}
              <div className="p-8 lg:p-12">
                <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-800 leading-tight">
                  {post.title}
                </h1>
                <div
                  className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  try {
    const posts = await getBlogPosts();
    return posts.map((post: BlogPost) => ({ slug: post.slug }));
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

export const revalidate = 7200; // 2 hours
