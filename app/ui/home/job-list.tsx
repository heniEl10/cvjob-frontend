import { JobPosting } from "@/app/lib/definitions";
import * as Avatar from "@radix-ui/react-avatar";
import { MapPin } from "lucide-react";

export const JobCard = ({
  job,
  onClick,
}: {
  job: JobPosting;
  onClick: () => void;
}) => {
  return (
    <div
      className="bg-white rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow duration-300 border border-gray-200"
      onClick={onClick}
    >
      <div className="flex items-center">
        <Avatar.Root className="w-12 h-12 rounded-full bg-gray-200 mr-4 flex items-center justify-center">
          <Avatar.Image
            src={job.company_logo?.replace("http://", "https://")}
            alt={job.company}
          />
          <Avatar.Fallback className="text-gray-600 font-semibold uppercase">
            {job.company
              .split(" ")
              .slice(0, 2)
              .map((word) => word[0])
              .join("")}
          </Avatar.Fallback>
        </Avatar.Root>
        <div>
          <h3 className="text-lg font-semibold">{job.title}</h3>
          <p className="text-sm font-semibold text-gray-600">{job.company}</p>
          <p className="text-sm mt-2">
            <span className="badge-job-type">{job.type}</span>
          </p>
        </div>
      </div>
      <p className="mt-2 text-sm font-medium text-gray-600">
        <MapPin size={20} className="inline-block mr-1.5 pb-1" />
        <span>{job.city}</span>
      </p>
      <p className="mt-2 text-sm text-gray-600">
        {job.description.length > 100
          ? job.description.slice(0, 100) + "..."
          : job.description}
      </p>
    </div>
  );
};

const JobList = ({
  jobs,
  onJobSelect,
}: {
  jobs: JobPosting[];
  onJobSelect: (job: JobPosting) => void;
}) => {
  return (
    <div className="h-full overflow-hidden md:border-r border-gray-200">
      <div className="h-full overflow-y-auto pr-4 space-y-4">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} onClick={() => onJobSelect(job)} />
        ))}
      </div>
    </div>
  );
};

export default JobList;
