import { column, stackedColumn } from "../../utils/tableColumns";

export const PEOPLE_COLUMNS = {
    directors: [
        stackedColumn("name", "idReference", "Name", "ID Reference", 289),
        column("address", "Address", 289),
        column("designation", "Designation", 289),
        column("appointedDate", "Appointed Date", 291),
    ],
    shareholders: [
        column("name", "Name / Company Name", 386),
        column("idReference", "ID Reference / Registration No.", 386),
        column("share", "Share Total", 386),
    ],
    charges: [
        column("no", "No.", 100),
        column("name", "Charged by", 265),
        column("total", "Total Charges", 262),
        column("status", "Charge Status", 266),
        column("createdDate", "Created Date", 265),
    ],
};

export const CAPITAL_COLUMNS = [
    column("total", "Total Issued Share Capital", 289),
    stackedColumn("ordinary", "ordinaryNonCash", "Ordinary (Cash)", "Ordinary (Non-Cash)", 290),
    stackedColumn("reference", "referenceNonCash", "Reference (Cash)", "Reference (Non-Cash)", 289),
    stackedColumn("others", "othersNonCash", "Others (Cash)", "Others (Non-Cash)", 290),
];

export const ANALYSIS_COLUMNS = [
    column("group", "Group", 387),
    column("share", "Total Share", 384),
    column("percentage", "Share Percentage (%)", 387),
];

export function fitColumns(columns, width) {
    const total = columns.reduce((sum, { width: own }) => sum + own, 0);
    let left = width;
    return columns.map((item, index) => {
        // The last column takes what rounding left, so the table never scrolls by a pixel.
        const fitted = index === columns.length - 1 ? left : Math.ceil((item.width / total) * width - 0.5);
        left -= fitted;
        return { ...item, width: fitted };
    });
}
