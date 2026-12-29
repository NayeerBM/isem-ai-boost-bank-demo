import { useMemo, useState } from "react";
import { Card, Tag, Tooltip } from "antd";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Line,
    LineChart,
    Tooltip as RechartsTooltip,
    XAxis,
    YAxis,
} from "recharts";
import ChartCard from "../ChartCard/ChartCard";
// import ExportButton from "../ExportButton/ExportButton";
import OverviewHeader from "../OverviewHeader/OverviewHeader";
import { useElementWidth } from "../../hooks/useElementWidth";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { ArrowDecreaseIcon, ArrowIncreaseIcon, MoreInfoIcon } from "../../assets/icons/SVGLogo";
import { CHART_TOOLTIP_PROPS, GRID_COLOR, WIDE_Y_AXIS_PROPS, X_AXIS_PROPS } from "../../styles/chartTheme";
// import { downloadCsv } from "../../utils/downloadCsv";
import { formatRM } from "../../utils/formatValue";
import {
    buildAxis,
    DEFAULT_GLOBAL_FILTER,
    defaultChartFilter,
    DURATION_SUMMARY,
    // exportFileName,
    withGlobalYear,
} from "../DashboardChartsFilterPopover/dashboardChartPeriods";
import {
    buildAppetite,
    // buildExportRows,
    buildKpiCards,
    buildKpis,
    buildSeries,
} from "./boardOverviewChartsData";
import "./BoardOverviewCharts.scss";

const BAR_COLORS = ["#09285F", "#5273B0", "#8EABE0", "#D5E4FF"];

const LINE_SERIES = [
    { key: "fraudLoss", name: "Fraud Loss", color: "#E53935" },
    { key: "fraudPrevented", name: "Fraud Prevented", color: "#1A7D71" },
];

const QUARTER_PADDING_RATIO = 0.27;

function TrendTag({ value, suffix = "" }) {
    if (!value) return null;
    const isUp = value > 0;
    const Icon = isUp ? ArrowIncreaseIcon : ArrowDecreaseIcon;

    return (
        <Tag
            className={`trend-tag trend-tag-${isUp ? "up" : "down"}`}
            icon={<Icon role="img" aria-hidden={false} aria-label={isUp ? "Increase" : "Decrease"} />}
        >
            {`${value}${suffix}`}
        </Tag>
    );
}

function OverviewSection({ filter, kpis, onFilterChange }) {
    return (
        <Card className="panel overview">
            <OverviewHeader filter={filter} onFilterChange={onFilterChange} />

            <Card className="tile overview-losses">
                <div className="overview-losses-label text-body">
                    Fraud Losses
                    <Tooltip
                        title="Amount is sourced manually from the Fraud Maintenance page."
                        placement="top"
                        overlayClassName="dark-tooltip"
                    >
                        <MoreInfoIcon className="overview-info" role="img" aria-hidden={false} aria-label="More information" />
                    </Tooltip>
                </div>
                <div className="overview-losses-value">
                    <span className="text-value">{formatRM(kpis.fraudLossesAmount)}</span>
                    <TrendTag value={kpis.fraudLossesChangePct} suffix="%" />
                </div>
            </Card>

            <div className="overview-kpis">
                {buildKpiCards(kpis).map((card) => (
                    <Card key={card.key} className="tile overview-kpi">
                        <div className="overview-kpi-value">
                            <span className="text-value">{card.value}</span>
                            <TrendTag value={card.change} />
                        </div>
                        <div className="overview-kpi-label text-body">{card.label}</div>
                        <p className="overview-kpi-description text-caption">{card.description}</p>
                    </Card>
                ))}
            </div>
        </Card>
    );
}

function SummaryBarChart({ title, metric, filterProps, data }) {
    const reducedMotion = usePrefersReducedMotion();
    const { duration } = filterProps.value;
    const axis = buildAxis(Math.max(...data.map((point) => point[metric])), duration);
    const hasHighlight = data.some((point) => point.highlighted);
    const bars = data.map((point, index) => ({ ...point, color: BAR_COLORS[index % BAR_COLORS.length] }));

    return (
        <ChartCard title={title} subtitle={DURATION_SUMMARY[duration]} filterProps={filterProps}>
            <BarChart data={bars} margin={{ top: 8, right: 11, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke={GRID_COLOR} />
                <XAxis {...X_AXIS_PROPS} />
                <YAxis {...WIDE_Y_AXIS_PROPS} domain={[0, axis.max]} ticks={axis.ticks} />
                <RechartsTooltip cursor={{ fill: "rgba(9, 40, 95, 0.04)" }} {...CHART_TOOLTIP_PROPS} />
                <Bar
                    dataKey={metric}
                    name={title}
                    barSize={10}
                    radius={[2, 2, 0, 0]}
                    isAnimationActive={!reducedMotion}
                    animationDuration={500}
                >
                    {bars.map((point) => (
                        <Cell key={point.key} fill={point.color} fillOpacity={hasHighlight && !point.highlighted ? 0.25 : 1} />
                    ))}
                </Bar>
            </BarChart>
        </ChartCard>
    );
}

function RiskTrendChart({ filterProps, data }) {
    const { ref, width } = useElementWidth();
    const reducedMotion = usePrefersReducedMotion();
    const axis = buildAxis(
        Math.max(...data.flatMap((point) => [point.fraudLoss, point.fraudPrevented])),
        filterProps.value.duration,
    );
    const sidePadding = data.length <= 4 ? Math.round(width * QUARTER_PADDING_RATIO) : 24;

    return (
        <ChartCard
            className="trend-card"
            title="Financial Crime Risk Trends"
            subtitle="Fraud Loss vs Fraud Prevented"
            filterProps={filterProps}
            legend={LINE_SERIES}
            plotRef={ref}
        >
            <LineChart data={data} margin={{ top: 8, right: 41, bottom: 0, left: 30 }}>
                <CartesianGrid vertical={false} stroke={GRID_COLOR} />
                <XAxis {...X_AXIS_PROPS} padding={{ left: sidePadding, right: sidePadding }} />
                <YAxis {...WIDE_Y_AXIS_PROPS} domain={[0, axis.max]} ticks={axis.ticks} />
                <RechartsTooltip cursor={{ stroke: GRID_COLOR }} {...CHART_TOOLTIP_PROPS} />
                {LINE_SERIES.map(({ key, name, color }) => (
                    <Line
                        key={key}
                        type="monotone"
                        dataKey={key}
                        name={name}
                        stroke={color}
                        strokeWidth={1}
                        dot={{ r: 3, fill: color, stroke: color }}
                        activeDot={{ r: 5 }}
                        isAnimationActive={!reducedMotion}
                        animationDuration={500}
                    />
                ))}
            </LineChart>
        </ChartCard>
    );
}

function RiskAppetiteStatus({ items }) {
    return (
        <Card className="panel" title={<h3 className="card-title">Financial Crime Risk Appetite Status</h3>}>
            <div className="appetite-grid">
                {items.map((item) => (
                    <Card key={item.key} className="tile appetite-item">
                        <div className="appetite-item-top">
                            <span className="text-body">{item.title}</span>
                            <Tag className={`appetite-tag appetite-tag-${item.tone}`}>{item.status}</Tag>
                        </div>
                        <span className="text-value">{item.value}</span>
                    </Card>
                ))}
            </div>
        </Card>
    );
}

function defaultChartFilters(globalFilter) {
    return {
        fraudLoss: defaultChartFilter(globalFilter),
        fraudPrevented: defaultChartFilter(globalFilter),
        trend: defaultChartFilter(globalFilter),
    };
}

function buildChart(chartFilter, globalFilter) {
    const filter = withGlobalYear(chartFilter, globalFilter);
    return { filter, data: buildSeries(filter, globalFilter) };
}

export default function BoardOverviewCharts() {
    const [filter, setFilter] = useState(DEFAULT_GLOBAL_FILTER);
    const [chartFilters, setChartFilters] = useState(() =>
        defaultChartFilters(DEFAULT_GLOBAL_FILTER));

    const resetFilters = defaultChartFilters(filter);
    const filterProps = (key, value) => ({
        value,
        resetValue: resetFilters[key],
        onApply: (next) => setChartFilters((prev) => ({ ...prev, [key]: next })),
    });

    const kpis = useMemo(() => buildKpis(filter), [filter]);
    const appetite = useMemo(() => buildAppetite(filter, kpis), [filter, kpis]);

    const fraudLoss = useMemo(
        () => buildChart(chartFilters.fraudLoss, filter),
        [chartFilters.fraudLoss, filter],
    );
    const fraudPrevented = useMemo(
        () => buildChart(chartFilters.fraudPrevented, filter),
        [chartFilters.fraudPrevented, filter],
    );
    const trend = useMemo(
        () => buildChart(chartFilters.trend, filter),
        [chartFilters.trend, filter],
    );

    // Export is disabled for now.
    // const handleExport = () => {
    //   downloadCsv(
    //     exportFileName("board-overview", filter),
    //     buildExportRows({
    //       globalFilter: filter,
    //       kpis,
    //       fraudLoss,
    //       fraudPrevented,
    //       trend,
    //       appetite,
    //     }),
    //   );
    // };

    return (
        <div className="board-overview">
            {/* <ExportButton onClick={handleExport} /> */}

            <OverviewSection filter={filter} kpis={kpis} onFilterChange={setFilter} />

            <div className="board-overview-charts">
                <SummaryBarChart
                    title="Fraud Loss"
                    metric="fraudLoss"
                    filterProps={filterProps("fraudLoss", fraudLoss.filter)}
                    data={fraudLoss.data}
                />
                <SummaryBarChart
                    title="Fraud Prevented"
                    metric="fraudPrevented"
                    filterProps={filterProps("fraudPrevented", fraudPrevented.filter)}
                    data={fraudPrevented.data}
                />
            </div>

            <RiskTrendChart filterProps={filterProps("trend", trend.filter)} data={trend.data} />

            <RiskAppetiteStatus items={appetite} />
        </div>
    );
}
