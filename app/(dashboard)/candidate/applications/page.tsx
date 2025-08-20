"use client";

import { useState, useEffect } from "react";
import { fetchMyApplications } from "@/app/lib/data";
import { Application } from "@/app/lib/definitions";
import { TableSkeleton } from "@/app/ui/components/skeletons";

const statusTranslations = {
  PE: "En attente",
  AC: "Acceptée",
  RE: "Refusée",
};

const statusColors = {
  PE: "bg-yellow-100 text-yellow-800",
  AC: "bg-green-100 text-green-800",
  RE: "bg-red-100 text-red-800",
};

const StatusBadge = ({ status }: { status: string }) => {
  const translatedStatus =
    statusTranslations[status as keyof typeof statusTranslations] || status;
  const colorClass =
    statusColors[status as keyof typeof statusColors] ||
    "bg-gray-100 text-gray-800";

  return (
    <span
      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${colorClass}`}
    >
      {translatedStatus}
    </span>
  );
};

const MyApplicationsPage = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadApplications = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchMyApplications();
        setApplications(data);
      } catch (error) {
        setError(
          "Échec du chargement des candidatures. Veuillez réessayer plus tard.",
        );
      }
      setIsLoading(false);
    };

    loadApplications();
  }, []);

  if (isLoading) {
    return <TableSkeleton />;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div className="flex flex-col">
      <div className="overflow-x-auto">
        <div className="py-2 align-middle inline-block min-w-full">
          <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
            {applications.length > 0 ? (
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Titre du poste
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Statut
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Date de candidature
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {applications.map((application) => (
                    <tr key={application.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {application.job_title}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <StatusBadge status={application.status} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(application.applied_on).toLocaleDateString(
                          "fr-FR",
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-4 text-center text-gray-500">
                Vous n&apos;avez pas encore postulé à une offre d&apos;emploi.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyApplicationsPage;
