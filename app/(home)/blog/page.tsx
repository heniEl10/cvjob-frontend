import { getBlogPosts } from "@/app/lib/blog";
import { BlogPost } from "@/app/lib/definitions";
import Link from "next/link";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts: BlogPost[] = await getBlogPosts();

  return (
    <div className="container mx-auto px-4 py-8">
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post: BlogPost) => (
            <div
              key={post.id}
              className="mt-5 rounded-lg border border-gray-200 bg-gray-50 pt-5 shadow-md transition duration-300 hover:shadow-lg"
            >
              {post.thumbnail ? (
                <Image
                  src={post.thumbnail.replace("http://", "https://")}
                  alt={post.title}
                  width={400}
                  height={300}
                  className="w-full h-40 rounded-t-lg object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Pas d&apos;image</span>
                </div>
              )}
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                <div
                  className="text-gray-600 mb-4 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: post.excerpt }}
                ></div>
                <p className="text-gray-500 text-sm mb-4">
                  Par {post.author} {" • "} Publié le{" "}
                  {new Date(post.created_at).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-block rounded-full bg-gray-300 px-4 py-2 text-xs font-semibold transition-colors duration-300 hover:bg-gray-400"
                >
                  Lire la suite
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center">
          <p>
            Aucun article n&apos;est disponible pour le moment. Revenez bientôt!
          </p>
        </div>
      )}
    </div>
  );
}
