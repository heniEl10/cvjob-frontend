import { useEffect, useState } from "react";
import Link from "next/link";
import { JobPosting } from "@/app/lib/definitions";
import { LatestArticlesSkeleton } from "@/app/ui/components/skeletons";
import { JobCard } from "@/app/ui/home/job-list";
import { getLatestJobPosts } from "@/app/lib/data";

export default function LatestJobPosts() {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const fetchedJobs = await getLatestJobPosts();
        setJobs(fetchedJobs);
        setIsLoading(false);

        // Start animation after content is loaded
        setTimeout(() => {
          setAnimate(true);
        }, 500);
      } catch (error) {
        console.error("Error fetching jobs:", error);
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (isLoading) {
    return <LatestArticlesSkeleton />;
  }

  return (
    <section className="bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        <h2
          className={`text-3xl font-bold text-center mb-8 transition-all duration-1000 ease-out ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Dernières offres d&apos;emploi
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((post: JobPosting, index: number) => (
            <Link
              href={`/offers?jobId=${post.id}`}
              key={post.id}
              className={`transition-all duration-1000 ease-out ${
                animate
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <JobCard job={post} onClick={() => {}} />
            </Link>
          ))}
        </div>
        <div
          className={`text-center mt-8 transition-all duration-1000 ease-out ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: `${jobs.length * 200 + 200}ms` }}
        >
          <Link
            href="/offers"
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-full text-lg font-semibold transition-colors duration-300 hover:bg-primary-700"
          >
            Voir tous les offres d&apos;emploi
          </Link>
        </div>
      </div>
    </section>
  );
}
