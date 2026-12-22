export function searchRows(rows, query, keys) {
    const text = query.trim().toLowerCase();
    return rows.filter((row) => keys.some((key) => String(row[key] ?? "").toLowerCase().includes(text)));
}
