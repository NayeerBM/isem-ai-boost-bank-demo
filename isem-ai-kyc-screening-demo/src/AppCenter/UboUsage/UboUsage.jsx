import { useState } from "react";
import { Button, message, Progress } from "antd";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BackArrowIcon } from "../../assets/SVGIcon/SVGLogo";
import FilterModal from "../../components/FilterModal/FilterModal";
import LinkButton from "../../components/LinkButton";
import { APP_USAGE_PATH } from "../../routePaths";
import { CHART_TOOLTIP_PROPS, GRID_COLOR, X_AXIS_PROPS, Y_AXIS_PROPS } from "../../styles/chartTheme";
import { filterRows } from "../../utils/filterRows";
import "../../Watchlist/Maintenance/Maintenance.scss";
import "../../Watchlist/KycScreening/KycSearch/KycSearch.scss";
import "../../Watchlist/KycScreening/KycHistory/KycHistory.scss";
import "../../Watchlist/BatchScreening/BatchScreening.scss";
import "./UboUsage.scss";

const LIMIT = 1000;
const CREDITS = [
    { month: "June 2025", credit: 500 },
    { month: "May 2025", credit: 500 },
    { month: "April 2025", credit: 100 },
    { month: "March 2025", credit: 100 },
    { month: "February 2025", credit: 20 },
    { month: "January 2025", credit: 10 },
];
const USED = [
    { month: "June 2025", used: 1000 },
    { month: "May 2025", used: 860 },
    { month: "April 2025", used: 420 },
];
const CALLS = [
    { year: "2023", calls: 52, color: "#09285F" },
    { year: "2024", calls: 80, color: "#8EABE0" },
    { year: "2025", calls: 70, color: "#D5E4FF" },
];
const TIERS = [["Tier 1", 10000], ["Tier 2", 100000], ["Tier 3", 1000000]];
const TICKS = [0, 25, 50, 75, 100];
const BAR_STEP = 110;
const number = (value) => value.toLocaleString("en-US");

function UsageCard({ title, columns, rows, className = "", children }) {
    const [filters, setFilters] = useState([]);

    return (
        <section className={`usage-panel ${className}`}>
            <h2 className="text-title">{title}</h2>
            {columns && <FilterModal label={`Filter ${title}`} columns={columns} value={filters} onChange={setFilters} />}
            {children(columns ? filterRows(rows, filters, columns) : rows)}
        </section>
    );
}

function CreditList({ rows }) {
    return (
        <>
            <p className="usage-value">{number(rows.reduce((total, row) => total + row.credit, 0))}</p>
            <dl className="usage-list">
                {rows.map(({ month, credit }) => (
                    <div key={month}>
                        <dt>{month}</dt>
                        <dd>{number(credit)}</dd>
                    </div>
                ))}
            </dl>
        </>
    );
}

function CreditUsed({ rows }) {
    const used = rows[0]?.used ?? 0;
    const percent = Math.round((used / LIMIT) * 100);

    return (
        <>
            <p className="usage-note">Credit will reset automatically on the 1st day of each month</p>
            <p className="usage-value">
                {`${percent}% used`}
                <small>{`(${number(used)} out of ${number(LIMIT)})`}</small>
            </p>
            <Progress className="usage-progress" percent={percent} showInfo={false} strokeWidth={20} strokeColor="#AA263C" trailColor="#FAFAFA" />
            {used >= LIMIT && (
                <p className="usage-limit">⚠️ You have reached your usage limit. Continued use will incur additional charges until the next refresh.</p>
            )}
        </>
    );
}

// ResponsiveContainer passes width and height; the side padding keeps the bars 110px apart in the middle.
function CallBars({ rows, width, height }) {
    const padding = Math.max(0, (width - Y_AXIS_PROPS.width - rows.length * BAR_STEP) / 2);

    return (
        <BarChart data={rows} width={width} height={height} margin={{ top: 10, right: 0, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke={GRID_COLOR} />
            <XAxis {...X_AXIS_PROPS} dataKey="year" padding={{ left: padding, right: padding }} />
            <YAxis {...Y_AXIS_PROPS} domain={[0, 100]} ticks={TICKS} />
            <Tooltip {...CHART_TOOLTIP_PROPS} cursor={false} />
            <Bar dataKey="calls" name="API Calls" barSize={10} radius={[2, 2, 0, 0]}>
                {rows.map(({ year, color }) => <Cell key={year} fill={color} />)}
            </Bar>
        </BarChart>
    );
}

function CallChart({ rows }) {
    return (
        <div className="usage-chart">
            <ResponsiveContainer width="100%" height="100%">
                <CallBars rows={rows} />
            </ResponsiveContainer>
        </div>
    );
}

export default function UboUsage() {
    return (
        <>
            <div>
                <LinkButton type="text" className="category-back" to={APP_USAGE_PATH}>
                    <BackArrowIcon />
                    Back
                </LinkButton>
            </div>

            <div className="usage-row">
                <UsageCard title="Total Credit Used" rows={CREDITS} columns={[{ key: "month", label: "Month" }, { key: "credit", label: "Credit", type: "Number" }]}>
                    {(rows) => <CreditList rows={rows} />}
                </UsageCard>
                <UsageCard title="Credit Used" rows={USED} columns={[{ key: "month", label: "Month" }, { key: "used", label: "Credit Used", type: "Number" }]}>
                    {(rows) => <CreditUsed rows={rows} />}
                </UsageCard>
            </div>

            <UsageCard
                title="Total API Call Performed"
                className="usage-panel-chart"
                rows={CALLS}
                columns={[{ key: "year", label: "Year" }, { key: "calls", label: "API Calls", type: "Number" }]}
            >
                {(rows) => <CallChart rows={rows} />}
            </UsageCard>

            <UsageCard title="Add-On Credit" className="usage-panel-addon" rows={TIERS}>
                {(rows) => (
                    <>
                        <p className="usage-note">Add-on any of these packages for your UBO Screening actions into your plan. Contact our Sales Team to get started.</p>
                        <div className="usage-tiers">
                            {rows.map(([title, actions]) => (
                                <div key={title} className="usage-tier">
                                    <h3>{title}</h3>
                                    <p>{`${number(actions)} actions / month`}</p>
                                </div>
                            ))}
                        </div>
                        <div className="usage-contact">
                            <p>To purchase, please proceed to contact our Sales Team or submit ticket for enquiry.</p>
                            <Button type="primary" className="kyc-primary-button" onClick={() => message.info("Contact Sales is not available yet.")}>Contact Sales</Button>
                        </div>
                    </>
                )}
            </UsageCard>
        </>
    );
}
