import { DocumentIcon, UsersIcon } from "@heroicons/react/24/outline";
import {
  BuildingIcon,
  CalendarCheck,
  FolderCheck,
  ShieldCheck,
} from "lucide-react";

interface StatsDisplayProps {
  recruitersCount: number;
  candidatesCount: number;
  resumesCount: number;
  offersCount: number;
  adminsCount: number;
  applicationsCount: number;
}

const AdminStats: React.FC<StatsDisplayProps> = ({
  recruitersCount,
  candidatesCount,
  resumesCount,
  offersCount,
  adminsCount,
  applicationsCount,
}) => {
  const stats = [
    {
      name: "Nombre de recruteurs",
      count: recruitersCount,
      Icon: BuildingIcon,
      color: "bg-blue-500",
    },
    {
      name: "Nombre de candidats",
      count: candidatesCount,
      Icon: UsersIcon,
      color: "bg-green-500",
    },
    {
      name: "Nombre de CVs",
      count: resumesCount,
      Icon: DocumentIcon,
      color: "bg-yellow-500",
    },
    {
      name: "Nombre d'offres",
      count: offersCount,
      Icon: FolderCheck,
      color: "bg-purple-500",
    },
    {
      name: "Nombre d'administrateurs de plateforme",
      count: adminsCount,
      Icon: ShieldCheck,
      color: "bg-red-500",
    },
    {
      name: "Nombre de candidatures",
      count: applicationsCount,
      Icon: CalendarCheck,
      color: "bg-indigo-500",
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
            <p className="text-2xl font-semibold text-gray-900">{item.count}</p>
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default AdminStats;
