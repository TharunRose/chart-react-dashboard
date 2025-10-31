import React, { useState, useMemo } from "react";
import Header from "../components/Header";
import ChartBar from "../components/ChartBar";
import ChartLine from "../components/ChartLine";

// sample years 2020-2025
const YEARS = [2020, 2021, 2022, 2023, 2024, 2025];

function generateSamplePopulation() {
  // base populations (millions)

  return YEARS.map((y, i) => Math.round(100 + i * 8 + Math.random() * 20));
}

export default function Dashboard({ onLogout }) {
  const [humansPopilationData, setHumansPopiulationData] = useState(() =>
    generateSamplePopulation()
  );

  const goldPrices = [20000, 25000, 30000, 35000, 40000, 90000];

  const [auto, setAuto] = useState(false);

  const labels = YEARS.map(String);

//   console.log(labels, humansPopilationData);

  // optional auto-refresh timer
  React.useEffect(() => {
    if (!auto) return;
    const id = setInterval(
      () => setHumansPopiulationData(generateSamplePopulation()),
      5000
    );
    return () => clearInterval(id);
  }, [auto]);

  const refresh = () => setHumansPopiulationData(generateSamplePopulation());

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <Header onLogout={onLogout} />

        <section className="mb-6">
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-semibold">Hello, Admin</h2>

            <p className="text-gray-600">
              Here's a quick look at sample population data (2020 - 2025)
            </p>
            <div className="mt-3 flex gap-3">
              <button
                className="px-3 py-1 bg-indigo-600 text-white rounded"
                onClick={refresh}
              >
                Refresh Charts
              </button>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={auto}
                  onChange={(e) => setAuto(e.target.checked)}
                />{" "}
                Auto-refresh (5s)
              </label>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ChartBar labels={labels} data={humansPopilationData} />
          <ChartLine labels={labels} data={goldPrices} />
        </section>

        <section className="mt-6 text-sm text-gray-600">
          <p>
            Data is sample/randomized — Population values are fictional and
            shown in <em>millions</em>.
          </p>
        </section>
      </div>
    </div>
  );
}
