// Rows whose values are all still switched on in a FilterPopover.
// hidden: { [rowKey]: [values switched off] }
export function applyFilter(rows, hidden) {
    return rows.filter((row) => Object.entries(hidden)
        .every(([key, values]) => !values.includes(row[key])));
}
