import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

interface DataPoint {
  date: string;
  count: number;
}

interface ApplicationsRateProps {
  initialData: DataPoint[];
  fetchData: (period: string) => Promise<DataPoint[]>;
}

const ApplicationsRate: React.FC<ApplicationsRateProps> = ({
  initialData,
  fetchData,
}) => {
  const [period, setPeriod] = useState("week");
  const [data, setData] = useState<DataPoint[]>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chartKey, setChartKey] = useState(Date.now());

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const newData = await fetchData(period);
        setData(newData);
      } catch (err) {
        setError(
          "Une erreur s'est produite lors de la récupération des données.",
        );
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [period, fetchData]);

  useEffect(() => {
    setChartKey(Date.now());
  }, [period]);

  const handlePeriodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPeriod(e.target.value);
  };

  const getXAxisTitle = (period: string) => {
    switch (period) {
      case "week":
        return "Jour";
      case "month":
        return "Semaine";
      case "year":
        return "Mois";
      default:
        return "Date";
    }
  };

  const formatDate = (dateString: string, period: string) => {
    const date = new Date(dateString);
    switch (period) {
      case "week":
        return date.toLocaleDateString("fr-FR", { weekday: "short" });
      case "month":
        return `Semaine ${Math.ceil(date.getDate() / 7)}`;
      case "year":
        return date.toLocaleDateString("fr-FR", { month: "short" });
      default:
        return dateString;
    }
  };

  const processDataForPeriod = (data: DataPoint[], period: string) => {
    switch (period) {
      case "week":
        return data.slice(-7);
      case "month":
        return data.reduce((acc: DataPoint[], curr, index) => {
          if (index % 7 === 0) {
            acc.push(curr);
          }
          return acc;
        }, []);
      case "year":
        return data.reduce((acc: DataPoint[], curr, index) => {
          if (index % 30 === 0) {
            acc.push(curr);
          }
          return acc;
        }, []);
      default:
        return data;
    }
  };

  const processedData = processDataForPeriod(data, period);

  const chartData = {
    labels: processedData.map((item) => formatDate(item.date, period)),
    datasets: [
      {
        label: "Nombre de candidatures",
        data: processedData.map((item) => item.count),
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: `Taux de candidatures pour la période sélectionnée`,
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: getXAxisTitle(period),
        },
      },
      y: {
        title: {
          display: true,
          text: "Nombre de candidatures",
        },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-8">
      <select
        value={period}
        onChange={handlePeriodChange}
        className="block w-full py-2 pl-3 pr-10 text-base border-gray-300 focus:outline-none focus:ring-primary-700 focus:border-primary-700 sm:text-sm rounded-md"
      >
        <option value="week">Les 7 derniers jours</option>
        <option value="month">Le mois dernier</option>
        <option value="year">L&apos;année dernière</option>
      </select>
      {loading ? (
        <div>Chargement...</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : (
        <Line key={chartKey} data={chartData} options={options} />
      )}
    </div>
  );
};

export default ApplicationsRate;
