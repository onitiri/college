import { useEffect, useState } from "react";
import Papa from "papaparse";

export default function useCollegeData(csvPath) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Papa.parse(csvPath, {
      download: true,
      header: true,
      complete: (res) => {
        const clean = res.data.map((row) => ({
          name: row.organizationName,
          state: row.state,
          rank: Number(row.undergradPop),
          medianBaseSalary: Number(row.medianBaseSalary)
        }));

        setData(clean);
        setLoading(false);
      }
    });
  }, [csvPath]);

  return { data, loading };
}
