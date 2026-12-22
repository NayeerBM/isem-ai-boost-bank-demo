import { chipColumn, column, stackedColumn } from "../../utils/tableColumns";

export const matchColumns = (widths) => [
    stackedColumn("name", "idReference", "Name", "ID Reference", widths[0]),
    column("category", "Category", widths[1]),
    column("total", "Total Hits", widths[2]),
    column("strong", "Total Strong Hits", widths[3]),
    column("weak", "Total Weak Hits", widths[4]),
];

export const noMatchColumns = (widths) => [
    stackedColumn("name", "idReference", "Name", "ID Reference", widths[0]),
    column("category", "Category", widths[1]),
    chipColumn("result", "Screening Result", widths[2]),
];

export const hitColumns = (widths) => [
    stackedColumn("source", "entityId", "Info Source", "Entity ID", widths[0]),
    chipColumn("nameMatch", "Name Match", widths[1]),
    column("findings", "Findings", widths[2]),
    stackedColumn("name", "idReference", "Name", "ID Reference", widths[3]),
    column("birthDate", "Date of Birth", widths[4]),
    stackedColumn("entityType", "gender", "Entity Type", "Gender", widths[5]),
    column("country", "Country", widths[6]),
    column("category", "Category", widths[7]),
].slice(0, widths.length);
