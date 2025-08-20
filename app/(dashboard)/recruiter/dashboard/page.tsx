"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { fetchRecruiterStats } from "@/app/lib/data";
import { StatsSkeleton } from "@/app/ui/components/skeletons";
import RecruiterStats from "@/app/ui/stats/recruiter-stats";

interface Stats {
  offers_count: number;
  applications_count: number;
  open_offers_count: number;
  closed_offers_count: number;
  most_popular_job_title: string;
  least_popular_job_title: string;
}

const Page = () => {
  const { data: session } = useSession();
  const [stats, setStats] = useState<Stats>({
    offers_count: 0,
    applications_count: 0,
    open_offers_count: 0,
    closed_offers_count: 0,
    most_popular_job_title: "",
    least_popular_job_title: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsData = await fetchRecruiterStats();
        setStats(statsData);
      } catch (err) {
        setError(
          "Une erreur s'est produite lors de la récupération des données. Veuillez réessayer plus tard.",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <StatsSkeleton />;
  }

  if (error) {
    return <div className="text-center mt-8 text-red-600">{error}</div>;
  }

  return (
    <div className="container mx-auto px-6 md:px-12 xl:px-24">
      <p className="text-2xl font-bold text-center my-6 text-gray-700">
        Bienvenue, {session?.user?.name} 👋 !
      </p>
      <RecruiterStats
        offerCount={stats.offers_count}
        applicationCount={stats.applications_count}
        openOffersCount={stats.open_offers_count}
        closedOffersCount={stats.closed_offers_count}
        mostPopularJobTitle={stats.most_popular_job_title}
        leastPopularJobTitle={stats.least_popular_job_title}
      />
    </div>
  );
};

export default Page;
