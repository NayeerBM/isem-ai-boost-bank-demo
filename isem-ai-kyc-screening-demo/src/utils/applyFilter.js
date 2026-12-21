export function applyFilter(rows, hidden) {
    return rows.filter((row) => Object.entries(hidden)
        .every(([key, values]) => !values.includes(row[key])));
}
