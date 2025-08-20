import {
  BuildingIcon,
  CalendarCheck,
  HourglassIcon,
  ShieldCheck,
  ShieldOffIcon,
  TagIcon,
} from "lucide-react";

interface StatsDisplayProps {
  applicationsCount: number;
  acceptedApplicationsCount: number;
  rejectedApplicationsCount: number;
  pendingApplicationsCount: number;
  mostAppliedJobCategory: string;
  mostAppliedJobCity: string;
}

const CandidateStats: React.FC<StatsDisplayProps> = ({
  applicationsCount,
  acceptedApplicationsCount,
  rejectedApplicationsCount,
  pendingApplicationsCount,
  mostAppliedJobCategory,
  mostAppliedJobCity,
}) => {
  const stats = [
    {
      name: "Nombre de candidatures",
      count: applicationsCount,
      Icon: CalendarCheck,
      color: "bg-indigo-500",
    },
    {
      name: "Nombre de candidatures acceptées",
      count: acceptedApplicationsCount,
      Icon: ShieldCheck,
      color: "bg-green-500",
    },
    {
      name: "Nombre de candidatures rejetées",
      count: rejectedApplicationsCount,
      Icon: ShieldOffIcon,
      color: "bg-red-500",
    },
    {
      name: "Nombre de candidatures en attente",
      count: pendingApplicationsCount,
      Icon: HourglassIcon,
      color: "bg-yellow-500",
    },
    {
      name: "Catégorie d'emploi la plus appliquée",
      count: mostAppliedJobCategory,
      Icon: TagIcon,
      color: "bg-purple-500",
    },
    {
      name: "La ville la plus appliquée",
      count: mostAppliedJobCity,
      Icon: BuildingIcon,
      color: "bg-blue-500",
    },
  ];

  return (
    <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((item) => (
        <div
          key={item.name}
          className="relative bg-white pt-5 px-4 pb-12 sm:pt-6 sm:px-6 shadow rounded-lg overflow-hidden"
        >
          <dt>
            <div className={`absolute ${item.color} rounded-md p-3`}>
              <item.Icon className="h-6 w-6 text-white" aria-hidden="true" />
            </div>
            <p className="ml-16 text-sm font-medium text-gray-500 truncate">
              {item.name}
            </p>
          </dt>
          <dd className="ml-16 flex items-baseline">
            <p
              className={`font-semibold text-gray-900 ${typeof item.count === "string" ? "text-base" : "text-2xl"}`}
            >
              {item.count}
            </p>
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default CandidateStats;
