import { Cell, Pie, PieChart, Tooltip } from "recharts";
import { CHART_TOOLTIP_PROPS } from "../../../styles/chartTheme";

const STATUSES = [
    ["Unassigned", "#09285F"],
    ["In Progress", "#8CA9DE"],
    ["Closed", "#D7E5FF"],
];

export default function HistoryChart({ rows }) {
    const parts = STATUSES.map(([name, color]) => ({ name, color, value: rows.filter((row) => row.status === name).length }));

    return (
        <section className="case-history-chart">
            <h3 className="text-title">Case History Summary</h3>
            <p>Total Cases by Status</p>
            <div className="case-history-chart-body">
                <div className="case-history-chart-ring">
                    <p>
                        <strong>{rows.length}</strong>
                        Total Cases
                    </p>
                    <PieChart width={200} height={200}>
                        <Pie data={parts} dataKey="value" innerRadius={70} outerRadius={100} startAngle={90} endAngle={-270} stroke="none">
                            {parts.map(({ name, color }) => <Cell key={name} fill={color} />)}
                        </Pie>
                        <Tooltip {...CHART_TOOLTIP_PROPS} />
                    </PieChart>
                </div>
                <ul>
                    {parts.map(({ name, color }) => (
                        <li key={name}>
                            <span style={{ background: color }} />
                            {name}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
