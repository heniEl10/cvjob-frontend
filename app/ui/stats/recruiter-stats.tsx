import { DocumentIcon, UsersIcon } from "@heroicons/react/24/outline";
import {
  ArrowBigDownIcon,
  ArrowBigUpIcon,
  FolderCheck,
  ShieldCheck,
} from "lucide-react";

interface StatsDisplayProps {
  offerCount: number;
  applicationCount: number;
  openOffersCount: number;
  closedOffersCount: number;
  mostPopularJobTitle: string;
  leastPopularJobTitle: string;
}

const AdminStats: React.FC<StatsDisplayProps> = ({
  offerCount,
  applicationCount,
  openOffersCount,
  closedOffersCount,
  mostPopularJobTitle,
  leastPopularJobTitle,
}) => {
  const stats = [
    {
      name: "Nombre total d'offres",
      count: offerCount,
      Icon: FolderCheck,
      color: "bg-purple-500",
    },
    {
      name: "Nombre de candidatures",
      count: applicationCount,
      Icon: DocumentIcon,
      color: "bg-blue-500",
    },
    {
      name: "Nombre d'offres ouvertes",
      count: openOffersCount,
      Icon: ShieldCheck,
      color: "bg-green-500",
    },
    {
      name: "Nombre d'offres fermées",
      count: closedOffersCount,
      Icon: ShieldCheck,
      color: "bg-red-500",
    },
    {
      name: "Intitulé de poste le plus populaire",
      count: mostPopularJobTitle,
      Icon: ArrowBigUpIcon,
      color: "bg-yellow-500",
    },
    {
      name: "Intitulé de poste le moins populaire",
      count: leastPopularJobTitle,
      Icon: ArrowBigDownIcon,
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

export default AdminStats;
