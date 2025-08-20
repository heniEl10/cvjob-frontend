"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/ui/components/dialog";
import { EyeIcon } from "@heroicons/react/24/outline";
import { JobPosting, Application } from "@/app/lib/definitions";
import { updateApplicationStatus } from "@/app/lib/data";
import DownloadButton from "@/app/ui/resumes/DownloadResume";
import { CheckSquare, XIcon } from "lucide-react";

const ViewJobApplicants = ({
  job,
  fetchJobPostingApplicants,
}: {
  job: JobPosting;
  fetchJobPostingApplicants: (jobId: number) => Promise<Application[]>;
}) => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadApplications = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchJobPostingApplicants(job.id as number);
        setApplications(data);
      } catch (err) {
        setError("Échec du chargement des candidats");
      } finally {
        setIsLoading(false);
      }
    };

    loadApplications();
  }, [job.id]);

  const updateStatus = async (applicationId: number, newStatus: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await updateApplicationStatus(applicationId, newStatus);
      setApplications(
        applications.map((app) =>
          app.id === applicationId ? { ...app, status: newStatus } : app,
        ),
      );
    } catch (err) {
      setError("Failed to update application status");
    } finally {
      setIsLoading(false);
    }
  };

  const markAsAccepted = (applicationId: number) =>
    updateStatus(applicationId, "AC");
  const markAsRejected = (applicationId: number) =>
    updateStatus(applicationId, "RE");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="table-button-outline">
          <EyeIcon className="w-5 h-5 mr-2" />
          Candidats
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[90vw] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Candidats pour : {job.title}</DialogTitle>
          <DialogDescription>
            Voir et gérer les candidats pour cette offre d&apos;emploi.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4 overflow-x-auto">
          {isLoading ? (
            <p>Chargement des candidats...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : applications.length === 0 ? (
            <p>Aucun candidat trouvé pour cette offre d&apos;emploi.</p>
          ) : (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nom
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                    Date de candidature
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {applications.map((application) => (
                  <tr
                    key={application.id}
                    className="flex flex-col sm:table-row"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {application.resume.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">
                      {application.resume.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">
                      {new Date(application.applied_on).toLocaleDateString(
                        "fr-FR",
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {application.status === "PE"
                        ? "En attente"
                        : application.status === "AC"
                          ? "Accepté"
                          : application.status === "RE"
                            ? "Refusé"
                            : application.status}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex flex-col sm:flex-row gap-2">
                        {application.resume && (
                          <DownloadButton resume={application.resume} />
                        )}
                        {(application.status === "PE" ||
                          application.status === "RE") && (
                          <button
                            className="save-button text-xs sm:text-sm"
                            onClick={() => markAsAccepted(application.id)}
                          >
                            <CheckSquare className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">Accepter</span>
                            <span className="sm:hidden">OK</span>
                          </button>
                        )}
                        {(application.status === "PE" ||
                          application.status === "AC") && (
                          <button
                            className="delete-button text-xs sm:text-sm"
                            onClick={() => markAsRejected(application.id)}
                          >
                            <XIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">Refuser</span>
                            <span className="sm:hidden">X</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ViewJobApplicants;
