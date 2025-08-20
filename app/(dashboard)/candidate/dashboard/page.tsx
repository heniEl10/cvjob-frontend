"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { fetchApplicationRate, fetchCandidateStats } from "@/app/lib/data";
import ApplicationsRate from "@/app/ui/stats/application-rate";
import { StatsSkeleton } from "@/app/ui/components/skeletons";
import CandidateStats from "@/app/ui/stats/candidate-stats";

interface DataPoint {
  date: string;
  count: number;
}

interface Stats {
  applications_count: number;
  accepted_applications_count: number;
  rejected_applications_count: number;
  pending_applications_count: number;
  most_applied_job_category: string;
  most_applied_job_city: string;
}

const Page = () => {
  const { data: session } = useSession();
  const [applicationRateData, setApplicationRateData] = useState<DataPoint[]>(
    [],
  );
  const [stats, setStats] = useState<Stats>({
    applications_count: 0,
    accepted_applications_count: 0,
    rejected_applications_count: 0,
    pending_applications_count: 0,
    most_applied_job_category: "",
    most_applied_job_city: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [applicationRateData, statsData] = await Promise.all([
          fetchApplicationRate("week"),
          fetchCandidateStats(),
        ]);
        setApplicationRateData(applicationRateData);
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
      <CandidateStats
        applicationsCount={stats.applications_count}
        acceptedApplicationsCount={stats.accepted_applications_count}
        rejectedApplicationsCount={stats.rejected_applications_count}
        pendingApplicationsCount={stats.pending_applications_count}
        mostAppliedJobCategory={stats.most_applied_job_category}
        mostAppliedJobCity={stats.most_applied_job_city}
      />
      <ApplicationsRate
        initialData={applicationRateData}
        fetchData={fetchApplicationRate}
      />
    </div>
  );
};

export default Page;
