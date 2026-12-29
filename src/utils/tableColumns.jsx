import { Tooltip } from "antd";
import MatchChip from "../components/MatchChip/MatchChip";
import StackedTitle from "../components/StackedTitle/StackedTitle";

const DATE = /^(\d{2})-(\d{2})-(\d{4})$/;
const THOUSANDS = /(\d),(?=\d{3})/g;
const sortable = (value) => String(value ?? "").replace(DATE, "$3$2$1").replace(THOUSANDS, "$1");

export function sortBy(key) {
    return (a, b) => sortable(a[key]).localeCompare(sortable(b[key]), undefined, { numeric: true });
}

export function column(key, title, width, extra) {
    return { key, dataIndex: key, title, width, sorter: sortBy(key), ...extra };
}

export function stackedColumn(key, secondKey, title, secondTitle, width) {
    return column(key, <StackedTitle top={title} bottom={secondTitle} />, width, {
        label: title,
        render: (value, row) => <StackedTitle top={value} bottom={row[secondKey]} />,
    });
}

export function chipColumn(key, title, width) {
    return column(key, title, width, { render: (value) => <MatchChip value={value} /> });
}

export function tooltipColumn(key, title, width, extra) {
    return column(key, title, width, {
        ellipsis: { showTitle: false },
        render: (value) => <Tooltip title={value} placement="topLeft">{value}</Tooltip>,
        ...extra,
    });
}

export function actionColumn(render) {
    return {
        key: "action",
        title: "Action",
        width: 90,
        align: "center",
        fixed: "right",
        className: "table-action batch-action-cell",
        render,
    };
}

export function toFilterColumns(columns) {
    return columns.map(({ key, title, label = title, type }) => ({ key, label, type }));
}
