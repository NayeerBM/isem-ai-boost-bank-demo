import moment from "moment";
import { DATE_FORMAT } from "./formatDate";

export const CONDITION_LABELS = {
    Like: "Like",
    NotLike: "Not Like",
    Equals: "Equals",
    NotEquals: "Not Equals",
    GreaterThan: "Greater Than",
    GreaterThanOrEqualTo: "Greater Than Or Equal To",
    LessThan: "Less Than",
    LessThanOrEqualTo: "Less Than Or Equal To",
};

const COMPARE = {
    LessThan: (a, b) => a < b,
    LessThanOrEqualTo: (a, b) => a <= b,
    Equals: (a, b) => a === b,
    GreaterThan: (a, b) => a > b,
    GreaterThanOrEqualTo: (a, b) => a >= b,
};

const TEXT = {
    Like: (a, b) => a.toLowerCase().includes(b.toLowerCase()),
    NotLike: (a, b) => !a.toLowerCase().includes(b.toLowerCase()),
    Equals: (a, b) => a === b,
    NotEquals: (a, b) => a !== b,
};

export const CONDITIONS = {
    String: Object.keys(TEXT),
    Number: Object.keys(COMPARE),
    Date: Object.keys(COMPARE),
};

const toNumber = (value) => Number(String(value).replace(/,/g, ""));
const toTime = (value) => moment(value, DATE_FORMAT, true).valueOf();

function matches(row, filter, type) {
    const value = row[filter.column] ?? "";
    if (type === "Number") return COMPARE[filter.condition](toNumber(value), toNumber(filter.value));
    if (type === "Date") return COMPARE[filter.condition](toTime(value), toTime(filter.value));
    return TEXT[filter.condition](String(value), filter.value);
}

export function filterRows(rows, filters, columns) {
    if (!filters.length) return rows;
    const types = Object.fromEntries(columns.map(({ key, type = "String" }) => [key, type]));
    return rows.filter((row) => filters.reduce((result, filter) => {
        const match = matches(row, filter, types[filter.column]);
        if (!filter.operator) return match;
        return filter.operator === "or" ? result || match : result && match;
    }, true));
}
