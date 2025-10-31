
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function ChartBar({ labels, data }) {
  const cfg = {
    labels,
    datasets: [
      {
        label: "Population (millions)",
        data,
        borderRadius: 6,
        barThickness: 40,
    
      },
    ],
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-medium mb-2">Population by Year (Bar)</h3>
      <Bar data={cfg} />
    </div>
  );
}
