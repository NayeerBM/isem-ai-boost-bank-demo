import StackedTitle from "../../components/StackedTitle";

const stacked = (key, small, top, bottom, width) => ({
    key,
    label: top,
    title: <StackedTitle top={top} bottom={bottom} />,
    width,
    render: (value, row) => <StackedTitle top={value} bottom={row[small]} />,
});

export const PEOPLE_COLUMNS = {
    directors: [
        stacked("name", "idReference", "Name", "ID Reference", 289),
        { key: "address", title: "Address", width: 289 },
        { key: "designation", title: "Designation", width: 289 },
        { key: "appointedDate", title: "Appointed Date", width: 291 },
    ],
    shareholders: [
        { key: "name", title: "Name / Company Name", width: 386 },
        { key: "idReference", title: "ID Reference / Registration No.", width: 386 },
        { key: "share", title: "Share Total", width: 386 },
    ],
    charges: [
        { key: "no", title: "No.", width: 100 },
        { key: "name", title: "Charged by", width: 265 },
        { key: "total", title: "Total Charges", width: 262 },
        { key: "status", title: "Charge Status", width: 266 },
        { key: "createdDate", title: "Created Date", width: 265 },
    ],
};

export const CAPITAL_COLUMNS = [
    { key: "total", title: "Total Issued Share Capital", width: 289 },
    stacked("ordinary", "ordinaryNonCash", "Ordinary (Cash)", "Ordinary (Non-Cash)", 290),
    stacked("reference", "referenceNonCash", "Reference (Cash)", "Reference (Non-Cash)", 289),
    stacked("others", "othersNonCash", "Others (Cash)", "Others (Non-Cash)", 290),
];

export const ANALYSIS_COLUMNS = [
    { key: "group", title: "Group", width: 387 },
    { key: "share", title: "Total Share", width: 384 },
    { key: "percentage", title: "Share Percentage (%)", width: 387 },
];

// Figma draws the same tables 1158, 930, 920 and 864px wide.
export function fitColumns(columns, width) {
    const total = columns.reduce((sum, column) => sum + column.width, 0);
    let left = width;
    return columns.map((column, index) => {
        // The last column takes what rounding left, so the table never scrolls by a pixel.
        const fitted = index === columns.length - 1 ? left : Math.ceil((column.width / total) * width - 0.5);
        left -= fitted;
        return { ...column, width: fitted };
    });
}
