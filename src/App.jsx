import { useState } from "react";
import Filters from "./components/Filters";
import KPIs from "./components/KPIs";
import Charts from "./components/Charts";
import DataTable from "./components/DataTable";
import Map from "./components/Map";
import useCollegeData from "./data/useCollegeData";

export default function App() {
  const { data, loading } = useCollegeData("/colleges.csv");
  const [filters, setFilters] = useState({
    state: "",
    minRank: "",
    maxRank: "",
    search: ""
  });

  if (loading) return <p>Loading data...</p>;

  // Apply filters safely
  const filteredData = data.filter((row) => {
    const matchState = filters.state ? row.state === filters.state : true;
    const matchRankMin = filters.minRank !== "" ? row.rank >= Number(filters.minRank) : true;
    const matchRankMax = filters.maxRank !== "" ? row.rank <= Number(filters.maxRank) : true;
    const matchSearch = (row.name || "")
      .toLowerCase()
      .includes(filters.search.toLowerCase());

    return matchState && matchRankMin && matchRankMax && matchSearch;
  });

  // Insights
  const totalColleges = filteredData.length;
  const avgRank =
    totalColleges > 0
      ? (
          filteredData.reduce((sum, row) => sum + (row.rank || 0), 0) / totalColleges
        ).toFixed(2)
      : 0;

  const statesRepresented = [
    ...new Set(filteredData.map((row) => row.state).filter(Boolean))
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>College Dashboard</h1>

      <Filters filters={filters} setFilters={setFilters} data={data} />

      <KPIs data={filteredData} />

      <Charts data={filteredData} />

      <Map data={filteredData} />

      <DataTable data={filteredData} />

      <div style={{ marginTop: "20px" }}>
        <h2>Insights</h2>
        {totalColleges === 0 ? (
          <p>No colleges match your current filters.</p>
        ) : (
          <ul>
            <li>Total colleges: {totalColleges}</li>
            <li>Average Population: {avgRank}</li>
            <li>States represented: {statesRepresented.join(", ")}</li>
          </ul>
        )}
      </div>
    </div>
  );
}
