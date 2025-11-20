import {
    BarChart,
    Bar,
    LineChart,
    Line,
    PieChart,
    Pie,
    Tooltip,
    XAxis,
    YAxis,
    ResponsiveContainer
  } from "recharts";
  
  export default function Charts({ data }) {
    const pieData = Object.entries(
      data.reduce((acc, row) => {
        acc[row.state] = (acc[row.state] || 0) + 1;
        return acc;
      }, {})
    ).map(([name, value]) => ({ name, value }));
  
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2rem",
          marginBottom: "20px"
        }}
      >
        {/* Bar Chart */}
        <div style={{ height: 300 }}>
          <h3>Median Salary by College (Top 20)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.slice(0, 20)}>
              <XAxis dataKey="name" hide />
              <YAxis />
              <Tooltip />
              <Bar dataKey="medianBaseSalary" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
  
        {/* Line Chart */}
        <div style={{ height: 300 }}>
          <h3>Rank Trend (Top 20)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.slice(0, 20)}>
              <XAxis dataKey="name" hide />
              <YAxis reversed />
              <Tooltip />
              <Line dataKey="rank" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </div>
  
        {/* Pie Chart */}
        <div style={{ height: 300 }}>
          <h3>Colleges by State</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} dataKey="value" label fill="#8884d8" />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }
  