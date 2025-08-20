import { useState, useEffect } from "react";
import { Search, MapPin, Tag } from "lucide-react";
import { fetchLocations, fetchCategories } from "@/app/lib/data";
import { useRouter } from "next/navigation";

interface JobSearchBarProps {
  onSearch?: (keywords: string, location: string, category: string) => void;
}

const JobSearchBar: React.FC<JobSearchBarProps> = ({ onSearch }) => {
  const [jobKeywords, setJobKeywords] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [locations, setLocations] = useState<{ id: string; name: string }[]>(
    [],
  );
  const [categories, setCategories] = useState<{ id: string; name: string }[]>(
    [],
  );
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const locationsData = await fetchLocations();
        setLocations(locationsData);

        const categoriesData = await fetchCategories();
        setCategories(categoriesData);
      } catch (error) {
        console.error("Erreur lors de la récupération des données:", error);
      }
    };

    fetchData();
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(
      "Recherche pour:",
      jobKeywords,
      "à",
      location,
      "catégorie:",
      category,
    );
    const searchParams = new URLSearchParams({
      keywords: jobKeywords,
      location,
      category,
    }).toString();
    router.push(`/offers?${searchParams}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row items-center max-w-4xl mx-auto space-y-4 md:space-y-0 md:space-x-4 px-4 py-4 md:px-0"
    >
      <div className="flex flex-col md:flex-row items-center w-full bg-background-200 rounded-lg shadow-md overflow-hidden">
        <div className="flex items-center w-full px-4 py-2 border-b md:border-b-0 md:border-r border-gray-200">
          <Search className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0" />
          <input
            type="text"
            placeholder="Trouvez votre emploi idéal"
            value={jobKeywords}
            onChange={(e) => setJobKeywords(e.target.value)}
            className="block w-full shadow-sm focus:ring-0 focus:border-primary-700 sm:text-sm border-gray-300 rounded-md"
          />
        </div>
        <div className="flex items-center w-full px-4 py-2 border-b md:border-b-0 md:border-r border-gray-200">
          <MapPin className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0" />
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="block w-full py-2 pl-3 pr-10 text-base border-gray-300 focus:outline-none focus:ring-0 focus:border-primary-700 sm:text-sm rounded-md"
          >
            <option value="">Toutes les villes</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.name}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center w-full px-4 py-2 relative">
          <Tag className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="block w-full py-2 pl-3 pr-10 text-base border-gray-300 focus:outline-none focus:ring-0 focus:border-primary-700 sm:text-sm rounded-md"
          >
            <option value="">Toutes les catégories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="w-full sm:w-auto px-6 py-2 bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition duration-300 rounded-full sm:rounded-full"
      >
        Rechercher
      </button>
    </form>
  );
};

export default JobSearchBar;
