import { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
  ChartOptions,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

interface DataPoint {
  date: string;
  rate: number;
}

interface CVRegistrationRateChartProps {
  initialData: DataPoint[];
  fetchData: (period: string) => Promise<DataPoint[]>;
}

const CVRegistrationRateChart: React.FC<CVRegistrationRateChartProps> = ({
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
        return data.slice(-7); // Last 7 days
      case "month":
        return data.reduce((acc: DataPoint[], curr, index) => {
          if (index % 7 === 0) {
            // Group by week
            acc.push(curr);
          }
          return acc;
        }, []);
      case "year":
        return data.reduce((acc: DataPoint[], curr, index) => {
          if (index % 30 === 0) {
            // Approximate month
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
        label: "Taux d'inscription des CVs (%)",
        data: processedData.map((item) => item.rate),
        backgroundColor: "rgba(15, 18, 80, 0.6)",
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: `Taux d'inscription des CVs pour la période sélectionnée`,
      },
    },
    scales: {
      x: {
        type: "category" as const,
        title: {
          display: true,
          text: getXAxisTitle(period),
        },
      },
      y: {
        title: {
          display: true,
          text: "Taux d'inscription (%)",
        },
        min: 0,
        max: 100,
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
        <div>Loading...</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : (
        <Bar key={chartKey} data={chartData} options={options} />
      )}
    </div>
  );
};

export default CVRegistrationRateChart;
