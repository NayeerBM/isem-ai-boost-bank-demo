import { seededNumber } from "../../../utils/seededRandom";

// Sample content of an uploaded batch file: the template's columns, 10 rows
// seeded by the batch, so a file always shows the same records.
const COMPANIES = ["Maybank", "CIMB Group", "Public Bank", "RHB Bank", "Petronas", "Genting", "Digi", "Maxis", "Axiata", "Sime Darby"];
const NAMES = ["Ahmad Ali", "Tan Wei Ming", "Siti Aminah", "Rajesh Kumar", "Lim Mei Ling", "Nur Aisyah", "Wong Kar Hoe", "Farah Hani", "Muthu Raman", "Chong Li Na"];
const ROWS = 10;

export function fileRecords(tab, row) {
    const pick = (list, index) => list[seededNumber(`${row.batchId}-${index}`, 0, list.length - 1)];
    const number = (index, digits) => String(seededNumber(`${row.batchId}-no-${index}`, 0, 10 ** digits - 1)).padStart(digits, "0");

    if (tab === "ubo") {
        return {
            columns: ["No.", "Company Name", "Registration No."],
            rows: Array.from({ length: ROWS }, (_, index) => [index + 1, pick(COMPANIES, index), number(index, 8)]),
        };
    }
    return {
        columns: ["No.", "Name", "ID Type", "ID Number"],
        rows: Array.from({ length: ROWS }, (_, index) => [index + 1, pick(NAMES, index), "Identity Number", number(index, 12)]),
    };
}
