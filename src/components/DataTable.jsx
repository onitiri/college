export default function DataTable({ data }) {
    return (
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px"
        }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>State</th>
            <th>Population</th>
            <th>Median Salary</th>
          </tr>
        </thead>
  
        <tbody>
          {data.slice(0, 100).map((row, i) => (
            <tr key={i}>
              <td>{row.name}</td>
              <td>{row.state}</td>
              <td>{row.rank}</td>
              <td>{row.medianBaseSalary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  