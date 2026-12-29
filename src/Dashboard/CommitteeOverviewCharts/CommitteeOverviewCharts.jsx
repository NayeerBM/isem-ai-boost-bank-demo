import { useMemo, useState } from "react";
import { Card } from "antd";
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
import {
    ClockAlertIcon,
    FlagIcon,
    FolderOpenIcon,
    PlusCircleDottedIcon,
    ShieldAlertIcon,
} from "../../assets/icons/SVGLogo";
import { AXIS_TICK, CHART_TOOLTIP_PROPS, GRID_COLOR, WIDE_Y_AXIS_PROPS, X_AXIS_PROPS } from "../../styles/chartTheme";
// import { downloadCsv } from "../../utils/downloadCsv";
import {
    DEFAULT_GLOBAL_FILTER,
    defaultChartFilter,
    // exportFileName,
    withGlobalYear,
} from "../DashboardChartsFilterPopover/dashboardChartPeriods";
import {
    buildAppetite,
    buildBacklog,
    // buildExportRows,
    buildInflowAxis,
    buildInflowSeries,
    buildKpiRows,
    buildTopRules,
    defaultInflowFilter,
    INFLOW_SERIES,
} from "./committeeOverviewChartsData";
import "./CommitteeOverviewCharts.scss";

const ICONS = {
    flag: FlagIcon,
    folder: FolderOpenIcon,
    plus: PlusCircleDottedIcon,
    shield: ShieldAlertIcon,
    clock: ClockAlertIcon,
};

const NARROW_WIDTH = 700;
const RULES_NARROW_WIDTH = 640;
const INFLOW_PADDING_RATIO = 0.28;
const BACKLOG_PADDING_RATIO = 0.2;

function KpiCard({ card, tone }) {
    const Icon = ICONS[card.icon];

    return (
        <Card className={`tile committee-kpi committee-kpi-${card.tone ?? tone}`}>
            <span className="text-value">{card.value}</span>
            <span className="committee-kpi-label text-body">{card.label}</span>
            <span className="committee-kpi-caption text-caption">{card.caption}</span>
            {Icon && <Icon className="committee-kpi-icon" color="currentColor" />}
        </Card>
    );
}

function OverviewSection({ filter, rows, onFilterChange }) {
    return (
        <Card className="panel overview">
            <OverviewHeader filter={filter} onFilterChange={onFilterChange} />

            {rows.map((row) => (
                <div key={row.key} className="committee-kpi-row">
                    {row.cards.map((card) => <KpiCard key={card.key} card={card} tone={row.tone} />)}
                </div>
            ))}
        </Card>
    );
}

function InflowCompletionChart({ filterProps, data, axis }) {
    const { ref, width } = useElementWidth();
    const reducedMotion = usePrefersReducedMotion();
    const sidePadding = data.length <= 5 && width >= NARROW_WIDTH ? Math.round(width * INFLOW_PADDING_RATIO) : 24;
    const hasHighlight = data.some((point) => point.highlighted);

    return (
        <ChartCard
            className="inflow-card"
            title="Red Flag Inflow vs Case Investigation Completion"
            subtitle="Productivity Summary"
            filterProps={filterProps}
            legend={INFLOW_SERIES}
            plotRef={ref}
        >
            <LineChart data={data} margin={{ top: 8, right: 41, bottom: 0, left: 30 }}>
                <CartesianGrid vertical={false} stroke={GRID_COLOR} />
                <XAxis {...X_AXIS_PROPS} padding={{ left: sidePadding, right: sidePadding }} />
                <YAxis {...WIDE_Y_AXIS_PROPS} domain={[0, axis.max]} ticks={axis.ticks} />
                <RechartsTooltip cursor={{ stroke: GRID_COLOR }} {...CHART_TOOLTIP_PROPS} />
                {INFLOW_SERIES.map(({ key, name, color }) => (
                    <Line
                        key={key}
                        type="monotone"
                        dataKey={key}
                        name={name}
                        stroke={color}
                        strokeWidth={1}
                        dot={({ cx, cy, payload, index }) => (
                            <circle
                                key={index}
                                cx={cx}
                                cy={cy}
                                r={3}
                                fill={color}
                                opacity={hasHighlight && !payload.highlighted ? 0.35 : 1}
                            />
                        )}
                        activeDot={{ r: 5 }}
                        isAnimationActive={!reducedMotion}
                        animationDuration={500}
                    />
                ))}
            </LineChart>
        </ChartCard>
    );
}

function BacklogChart({ filterProps, data, axis }) {
    const { ref, width } = useElementWidth();
    const reducedMotion = usePrefersReducedMotion();
    const wide = width >= NARROW_WIDTH;
    const sidePadding = wide ? Math.round(width * BACKLOG_PADDING_RATIO) : 8;

    return (
        <ChartCard title="AML Investigation Backlogs" subtitle="Cases Summary" filterProps={filterProps} plotRef={ref}>
            <BarChart data={data} margin={{ top: 8, right: 41, bottom: 0, left: 30 }}>
                <CartesianGrid vertical={false} stroke={GRID_COLOR} />
                <XAxis
                    {...X_AXIS_PROPS}
                    padding={{ left: sidePadding, right: sidePadding }}
                    tickFormatter={(label) => (wide ? label : label.replace(" Days", "d"))}
                />
                <YAxis {...WIDE_Y_AXIS_PROPS} domain={[0, axis.max]} ticks={axis.ticks} />
                <RechartsTooltip cursor={{ fill: "rgba(9, 40, 95, 0.04)" }} {...CHART_TOOLTIP_PROPS} />
                <Bar
                    dataKey="cases"
                    name="Open cases"
                    barSize={10}
                    radius={[2, 2, 0, 0]}
                    isAnimationActive={!reducedMotion}
                    animationDuration={500}
                >
                    {data.map((point) => <Cell key={point.key} fill={point.color} />)}
                </Bar>
            </BarChart>
        </ChartCard>
    );
}

const LABEL_WIDTH = 125;
const LABEL_GAP = 15;
const MAX_CHARS_PER_LINE = 15;
const LINE_HEIGHT = 18;

function wrapLabel(text) {
    return text.split(" ").reduce((lines, word) => {
        const last = lines[lines.length - 1];
        if (last && `${last} ${word}`.length <= MAX_CHARS_PER_LINE) {
            lines[lines.length - 1] = `${last} ${word}`;
        } else {
            lines.push(word);
        }
        return lines;
    }, []);
}

function RuleTick({ x, y, payload }) {
    const lines = wrapLabel(payload.value);
    const firstLineOffset = -((lines.length - 1) * LINE_HEIGHT) / 2;
    return (
        <text
            x={x}
            y={y}
            textAnchor="end"
            dominantBaseline="middle"
            {...AXIS_TICK}
        >
            {lines.map((line, index) => (
                <tspan
                    key={line}
                    x={x}
                    dy={index === 0 ? firstLineOffset : LINE_HEIGHT}
                >
                    {line}
                </tspan>
            ))}
        </text>
    );
}

const NUMBER_AXIS_PROPS = {
    type: "number",
    axisLine: false,
    tickLine: false,
    tick: AXIS_TICK,
    interval: 0,
};

function TopRulesChart({ filterProps, data, axis }) {
    const { ref, width } = useElementWidth();
    const reducedMotion = usePrefersReducedMotion();
    const domain = [0, axis.max];
    const ticks = width && width < RULES_NARROW_WIDTH ? axis.ticks.filter((_, index) => index % 2 === 0) : axis.ticks;

    return (
        <ChartCard
            className="rules-card"
            title="Top 10 Rules Generating Red Flags"
            subtitle="Rules Summary"
            filterProps={filterProps}
            plotRef={ref}
        >
            <BarChart data={data} layout="vertical" margin={{ top: 0, right: 40, bottom: 0, left: 20 }}>
                <CartesianGrid horizontal={false} stroke={GRID_COLOR} xAxisId="count" />
                <XAxis
                    {...NUMBER_AXIS_PROPS}
                    xAxisId="share"
                    orientation="top"
                    tickMargin={10}
                    domain={domain}
                    ticks={ticks}
                    tickFormatter={(value) => `${Math.round((value / axis.max) * 100)}%`}
                />
                <XAxis {...NUMBER_AXIS_PROPS} xAxisId="count" domain={domain} tickMargin={11} ticks={ticks} />
                <YAxis
                    type="category"
                    dataKey="rule"
                    axisLine={false}
                    tickLine={false}
                    width={LABEL_WIDTH + LABEL_GAP}
                    tickMargin={LABEL_GAP}
                    interval={0}
                    tick={<RuleTick />}
                />
                <RechartsTooltip cursor={{ fill: "rgba(9, 40, 95, 0.04)" }} {...CHART_TOOLTIP_PROPS} />
                <Bar
                    dataKey="redFlags"
                    name="Red flags"
                    xAxisId="count"
                    barSize={20}
                    radius={[0, 2, 2, 0]}
                    isAnimationActive={!reducedMotion}
                    animationDuration={500}
                >
                    {data.map((point) => <Cell key={point.key} fill={point.color} />)}
                </Bar>
            </BarChart>
        </ChartCard>
    );
}

function ClientRiskAppetite({ items }) {
    return (
        <Card className="panel" title={<h3 className="card-title">Client Risk Appetite</h3>}>
            <div className="client-appetite-grid">
                {items.map((item) => (
                    <Card key={item.key} className="tile client-appetite-item">
                        <span className="text-body">{item.title}</span>
                        <span className="text-value">{item.value}</span>
                    </Card>
                ))}
            </div>
        </Card>
    );
}

function defaultChartFilters(globalFilter) {
    return {
        inflow: defaultInflowFilter(globalFilter),
        backlog: defaultChartFilter(globalFilter),
        rules: defaultChartFilter(globalFilter),
    };
}

export default function CommitteeOverviewCharts() {
    const [filter, setFilter] = useState(DEFAULT_GLOBAL_FILTER);
    const [chartFilters, setChartFilters] = useState(() =>
        defaultChartFilters(DEFAULT_GLOBAL_FILTER));

    const resetFilters = defaultChartFilters(filter);
    const filterProps = (key, value) => ({
        value,
        resetValue: resetFilters[key],
        onApply: (next) => setChartFilters((prev) => ({ ...prev, [key]: next })),
    });

    const kpiRows = useMemo(() => buildKpiRows(filter), [filter]);

    const inflow = useMemo(() => {
        const applied = withGlobalYear(chartFilters.inflow, filter);
        const data = buildInflowSeries(applied, filter);
        return {
            filter: applied,
            data,
            axis: buildInflowAxis(data, applied.duration),
        };
    }, [chartFilters.inflow, filter]);

    const backlog = useMemo(() => {
        const applied = withGlobalYear(chartFilters.backlog, filter);
        return { filter: applied, ...buildBacklog(applied, filter) };
    }, [chartFilters.backlog, filter]);

    const rules = useMemo(() => {
        const applied = withGlobalYear(chartFilters.rules, filter);
        return { filter: applied, ...buildTopRules(applied, filter) };
    }, [chartFilters.rules, filter]);

    const appetite = useMemo(() => buildAppetite(filter), [filter]);

    // Export is disabled for now.
    // const handleExport = () => {
    //   downloadCsv(
    //     exportFileName("committee-overview", filter),
    //     buildExportRows({
    //       globalFilter: filter,
    //       kpiRows,
    //       inflow,
    //       backlog,
    //       rules,
    //       appetite,
    //     }),
    //   );
    // };

    return (
        <div className="committee-overview">
            {/* <ExportButton onClick={handleExport} /> */}

            <OverviewSection filter={filter} rows={kpiRows} onFilterChange={setFilter} />

            <InflowCompletionChart filterProps={filterProps("inflow", inflow.filter)} data={inflow.data} axis={inflow.axis} />

            <BacklogChart filterProps={filterProps("backlog", backlog.filter)} data={backlog.data} axis={backlog.axis} />

            <TopRulesChart filterProps={filterProps("rules", rules.filter)} data={rules.data} axis={rules.axis} />

            <ClientRiskAppetite items={appetite} />
        </div>
    );
}
