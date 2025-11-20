export default function Filters({ filters, setFilters, data }) {
    const uniqueStates = [...new Set(data.map((d) => d.state))];
  
    return (
      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "20px",
          flexWrap: "wrap"
        }}
      >
        <select
          value={filters.state}
          onChange={(e) => setFilters({ ...filters, state: e.target.value })}
        >
          <option value="">All States</option>
          {uniqueStates.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
  
        <input
          type="number"
          placeholder="Min Population"
          value={filters.minRank}
          onChange={(e) => setFilters({ ...filters, minRank: e.target.value })}
        />
  
        <input
          type="number"
          placeholder="Max Population"
          value={filters.maxRank}
          onChange={(e) => setFilters({ ...filters, maxRank: e.target.value })}
        />
  
        <input
          type="text"
          placeholder="Search by name"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
      </div>
    );
  }
  