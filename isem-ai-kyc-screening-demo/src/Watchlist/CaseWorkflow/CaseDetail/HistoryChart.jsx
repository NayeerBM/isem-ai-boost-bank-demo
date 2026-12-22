const STATUSES = [
    ["Unassigned", "#09285F"],
    ["In Progress", "#8CA9DE"],
    ["Closed", "#D7E5FF"],
];
const RADIUS = 85;
const LENGTH = 2 * Math.PI * RADIUS;

export default function HistoryChart({ rows }) {
    const parts = STATUSES.map(([label, color]) => ({ label, color, count: rows.filter((row) => row.status === label).length }));
    const offsets = parts.map((_, index) => parts.slice(0, index).reduce((sum, part) => sum + part.count, 0));

    return (
        <section className="case-history-chart">
            <h3 className="text-title">Case History Summary</h3>
            <p>Total Cases by Status</p>
            <div className="case-history-chart-body">
                <svg width="200" height="200" viewBox="0 0 200 200" role="img" aria-label="Total cases by status">
                    <g transform="rotate(-90 100 100)">
                        {parts.map(({ label, color, count }, index) => (
                            <circle
                                key={label}
                                cx="100"
                                cy="100"
                                r={RADIUS}
                                fill="none"
                                stroke={color}
                                strokeWidth="30"
                                strokeDasharray={`${(count / rows.length) * LENGTH} ${LENGTH}`}
                                strokeDashoffset={-(offsets[index] / rows.length) * LENGTH}
                            >
                                <title>{`${label}: ${count}`}</title>
                            </circle>
                        ))}
                    </g>
                    <text x="100" y="98" className="case-history-chart-total">{rows.length}</text>
                    <text x="100" y="114" className="case-history-chart-label">Total Cases</text>
                </svg>
                <ul>
                    {parts.map(({ label, color }) => (
                        <li key={label}>
                            <span style={{ background: color }} />
                            {label}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
