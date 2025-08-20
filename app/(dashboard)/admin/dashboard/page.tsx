"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { fetchCVRegistrationRate, fetchAdminStats } from "@/app/lib/data";
import AdminStats from "@/app/ui/stats/admin-stats";
import CVRegistrationRateChart from "@/app/ui/stats/cv-registration-rate";
import { StatsSkeleton } from "@/app/ui/components/skeletons";

interface DataPoint {
  date: string;
  rate: number;
}

interface Stats {
  recruiters_count: number;
  candidates_count: number;
  resumes_count: number;
  offers_count: number;
  admins_count: number;
  applications_count: number;
}

const Page = () => {
  const { data: session } = useSession();
  const [cvRateData, setCVRateData] = useState<DataPoint[]>([]);
  const [stats, setStats] = useState<Stats>({
    recruiters_count: 0,
    candidates_count: 0,
    resumes_count: 0,
    offers_count: 0,
    admins_count: 0,
    applications_count: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cvRateData, statsData] = await Promise.all([
          fetchCVRegistrationRate("week"),
          fetchAdminStats(),
        ]);
        setCVRateData(cvRateData);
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
      <AdminStats
        recruitersCount={stats.recruiters_count}
        candidatesCount={stats.candidates_count}
        resumesCount={stats.resumes_count}
        offersCount={stats.offers_count}
        adminsCount={stats.admins_count}
        applicationsCount={stats.applications_count}
      />
      <CVRegistrationRateChart
        initialData={cvRateData}
        fetchData={fetchCVRegistrationRate}
      />
    </div>
  );
};

export default Page;
