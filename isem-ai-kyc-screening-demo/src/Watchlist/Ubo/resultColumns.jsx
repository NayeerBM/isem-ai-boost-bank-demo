import MatchChip from "../../components/MatchChip";
import StackedTitle from "../../components/StackedTitle";

const stacked = (key, small, top, bottom, width) => ({
    key,
    label: top,
    title: <StackedTitle top={top} bottom={bottom} />,
    width,
    render: (value, row) => <StackedTitle top={value} bottom={row[small]} />,
});
const chip = (value) => <MatchChip value={value} />;

// The widths follow the columns' order.
export const matchColumns = (widths) => [
    stacked("name", "idReference", "Name", "ID Reference", widths[0]),
    { key: "category", title: "Category", width: widths[1] },
    { key: "total", title: "Total Hits", width: widths[2] },
    { key: "strong", title: "Total Strong Hits", width: widths[3] },
    { key: "weak", title: "Total Weak Hits", width: widths[4] },
];

export const noMatchColumns = (widths) => [
    stacked("name", "idReference", "Name", "ID Reference", widths[0]),
    { key: "category", title: "Category", width: widths[1] },
    { key: "result", title: "Screening Result", width: widths[2], render: chip },
];

export const hitColumns = (widths) => [
    stacked("source", "entityId", "Info Source", "Entity ID", widths[0]),
    { key: "nameMatch", title: "Name Match", width: widths[1], render: chip },
    { key: "findings", title: "Findings", width: widths[2] },
    stacked("name", "idReference", "Name", "ID Reference", widths[3]),
    { key: "birthDate", title: "Date of Birth", width: widths[4] },
    stacked("entityType", "gender", "Entity Type", "Gender", widths[5]),
    { key: "country", title: "Country", width: widths[6] },
    { key: "category", title: "Category", width: widths[7] },
].slice(0, widths.length);
