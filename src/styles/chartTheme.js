import { createElement, Fragment } from "react";

export const GRID_COLOR = "#D9D9D9";

export const AXIS_TICK = {
    fill: "#7F7F7F",
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: 0.4,
    fontFamily: "Manrope, sans-serif",
};

export const Y_AXIS_PROPS = {
    axisLine: false,
    tickLine: false,
    tick: AXIS_TICK,
    width: 41,
    tickMargin: 14,
};

export const WIDE_Y_AXIS_PROPS = { ...Y_AXIS_PROPS, width: 51, tickMargin: 10 };

export const X_AXIS_PROPS = {
    dataKey: "label",
    axisLine: false,
    tickLine: false,
    tick: AXIS_TICK,
    tickMargin: 20,
    height: 38,
    interval: 0,
};

export const CHART_TOOLTIP_PROPS = {
    wrapperClassName: "chart-tooltip",
    labelClassName: "chart-tooltip-label",
    contentStyle: {
        padding: "8px 15px 6px",
        backgroundColor: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        whiteSpace: "normal",
    },
    labelStyle: { marginBottom: "5px" },
    itemStyle: { padding: 0, color: "inherit" },
    formatter(value, name, { color, payload }) {
        return [
            createElement(
                Fragment,
                null,
                createElement("span", {
                    className: "chart-tooltip-dot",
                    style: { background: color ?? payload?.color ?? payload?.fill },
                }),
                createElement("span", null, name),
                createElement("strong", null, value),
            ),
            null,
        ];
    },
};
