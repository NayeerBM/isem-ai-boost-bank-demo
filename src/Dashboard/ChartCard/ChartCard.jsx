import { Card } from "antd";
import { ResponsiveContainer } from "recharts";
import DashboardChartsFilterPopover from "../DashboardChartsFilterPopover/DashboardChartsFilterPopover";
import "./ChartCard.scss";

export default function ChartCard({ title, subtitle, filterProps, legend, plotRef, className = "", children }) {
    return (
        <Card
            className={`panel chart-card ${className}`}
            title={(
                <>
                    <h3 className="card-title">{title}</h3>
                    <p className="chart-card-subtitle text-body">{subtitle}</p>
                </>
            )}
            extra={<DashboardChartsFilterPopover ariaLabel={`Filter ${title}`} {...filterProps} />}
        >
            <div className="chart-card-plot" ref={plotRef}>
                <ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer>
            </div>

            {legend && (
                <ul className="chart-card-legend">
                    {legend.map(({ key, name, color }) => (
                        <li key={key} className="text-body">
                            <span style={{ background: color }} />
                            {name}
                        </li>
                    ))}
                </ul>
            )}
        </Card>
    );
}
