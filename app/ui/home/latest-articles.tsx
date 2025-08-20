"use client";

import { BlogPost } from "@/app/lib/definitions";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { LatestArticlesSkeleton } from "@/app/ui/components/skeletons";
import { getLatestBlogPosts } from "@/app/lib/blog";
import { Calendar, User, ArrowRight } from "lucide-react";

export default function LatestArticles() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const fetchedPosts = await getLatestBlogPosts();
        setPosts(fetchedPosts);
        setIsLoading(false);
        setTimeout(() => setAnimate(true), 500);
      } catch (error) {
        console.error("Error fetching blog posts:", error);
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (isLoading) {
    return <LatestArticlesSkeleton />;
  }

  return (
    <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-16">
      <div className="container mx-auto px-4">
        <h2
          className={`text-4xl font-bold text-center mb-12 transition-all duration-1000 ease-out ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Découvrez Nos Derniers Articles
        </h2>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post: BlogPost, index: number) => (
            <div
              key={post.id}
              className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                animate
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative">
                {post.thumbnail ? (
                  <Image
                    src={post.thumbnail.replace("http://", "https://")}
                    alt={post.title}
                    width={400}
                    height={200}
                    className="w-full h-56 object-cover transition-transform"
                  />
                ) : (
                  <div className="w-full h-56 bg-gradient-to-r from-blue-100 to-indigo-100 flex items-center justify-center">
                    <span className="text-gray-500 font-semibold">
                      Pas d&apos;image
                    </span>
                  </div>
                )}
                <div className="absolute top-0 right-0 bg-orange-700 text-white px-3 py-1 m-2 rounded-full text-xs font-semibold">
                  Nouveau
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-800 hover:text-primary-600 transition-colors duration-300">
                  {post.title}
                </h3>
                <div
                  className="text-gray-600 mb-4 line-clamp-3"
                  dangerouslySetInnerHTML={{ __html: post.excerpt ?? "" }}
                ></div>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  {post.author && (
                    <div className="flex items-center mr-4">
                      <User size={14} className="mr-1" />
                      <span>{post.author}</span>
                    </div>
                  )}
                  {post.created_at && (
                    <div className="flex items-center">
                      <Calendar size={14} className="mr-1" />
                      <span>
                        {new Date(post.created_at).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  )}
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center rounded-full bg-gray-300 px-4 py-2 text-sm font-semibold transition-all duration-300 hover:bg-gray-400 hover:shadow-md"
                >
                  Lire la suite
                  <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div
          className={`text-center mt-12 transition-all duration-1000 ease-out ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: `${posts.length * 200 + 200}ms` }}
        >
          <Link
            href="/blog"
            className="inline-flex items-center bg-primary-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:bg-primary-700 hover:shadow-lg transform hover:-translate-y-1"
          >
            Voir tous les articles
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
