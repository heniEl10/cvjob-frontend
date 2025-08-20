import { useState } from "react";
import { JobPosting } from "@/app/lib/definitions";
import * as Avatar from "@radix-ui/react-avatar";
import { MapPin } from "lucide-react";
import ApplyButton from "@/app/ui/home/apply-button";

const JobDetails = ({
  job,
  onBack,
}: {
  job: JobPosting | null;
  onBack: () => void;
}) => {
  const [hasApplied, setHasApplied] = useState(false);

  if (!job)
    return (
      <div className="bg-white rounded-lg p-6 text-center text-gray-600">
        Sélectionnez une offre pour voir les détails
      </div>
    );

  const handleApplyStatusChange = (status: boolean) => {
    setHasApplied(status);
  };

  return (
    <div className="bg-white rounded-lg p-6 overflow-y-auto max-h-[calc(100vh-200px)]">
      <button onClick={onBack} className="md:hidden mb-4 text-blue-500">
        ← Retour à la liste
      </button>
      <div className="flex items-center mb-4 justify-between">
        <div className="flex items-center">
          <Avatar.Root className="w-16 h-16 rounded-full bg-gray-200 mr-4 flex items-center justify-center">
            <Avatar.Image src={job.company_logo} alt={job.company} />
            <Avatar.Fallback className="text-gray-600 font-semibold text-xl uppercase">
              {job.company
                .split(" ")
                .slice(0, 2)
                .map((word) => word[0])
                .join("")}
            </Avatar.Fallback>
          </Avatar.Root>
          <div>
            <h2 className="text-2xl font-semibold">{job.title}</h2>
            <p className="text-gray-600 font-semibold">{job.company}</p>
            <p className="text-sm mt-2">
              <span className="badge-job-type">{job.type}</span>
            </p>
          </div>
        </div>
        <ApplyButton
          jobId={job.id as number}
          onApplyStatusChange={handleApplyStatusChange}
        />
      </div>
      <div className="space-y-2 mb-6">
        <p className="mt-2 font-medium text-gray-600">
          <MapPin size={20} className="inline-block mr-1.5 pb-1" />
          <span>{job.city}</span>
        </p>
        <p>
          <span className="font-semibold">Catégorie:</span> {job.category}
        </p>
        <p>
          <span className="font-semibold">Nombre de postes:</span>{" "}
          {job.number_of_candidates}
        </p>
        <p>
          <span className="font-semibold">Publié le:</span>{" "}
          {job.created_on
            ? new Date(job.created_on).toLocaleDateString("fr-FR")
            : "N/A"}
        </p>
        <p className="mt-4 text-gray-700 leading-relaxed">{job.description}</p>
      </div>
      {hasApplied && (
        <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-md">
          Vous avez postulé à cette offre avec succès!
        </div>
      )}
    </div>
  );
};

export default JobDetails;
