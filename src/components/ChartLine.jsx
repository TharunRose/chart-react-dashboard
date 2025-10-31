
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
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function ChartLine({ labels, data }) {
  const cfg = {
    labels,
    datasets: [
      {
        label: "Gold Rate",
        data,
        tension: 0.3,
        fill: false,
        pointRadius: 4,
      },
    ],
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-medium mb-2">Gold Rate by Year (Line)</h3>
      <Line data={cfg} />
    </div>
  );
}
