import { seededNumber } from "../../../utils/seededRandom";

export const DECISIONS = ["Overwrite Existing", "Keep Both", "Skip"];

const NAMES = ["Tan Wei Ming", "Lim Siew Ling", "Ong Boon Keat", "Rajesh Kumar", "Chen Jia Hui", "Muhammad Firdaus", "Wong Kar Lok", "Nur Aisyah"];
const FIRST_DECISIONS = [0, 1, 1, 2, 2];

const pick = (list, seed) => list[seededNumber(seed, 0, list.length - 1)];

export function getDuplicates() {
    return Array.from({ length: 24 }, (_, index) => {
        const seed = `duplicate-${index}`;
        const name = pick(NAMES, `${seed}-name`);
        return {
            key: seed,
            existingUid: `UID${seededNumber(`${seed}-old`, 10000, 49999)}`,
            existingName: name,
            newUid: `UID${seededNumber(`${seed}-new`, 50000, 99999)}`,
            newName: index % 3 === 0 ? name.toUpperCase() : name,
            decision: DECISIONS[FIRST_DECISIONS[index % FIRST_DECISIONS.length]],
        };
    });
}

const RECORDS = [
    { source: "World-Check", entityId: "WC-10421", name: "Strong", face: "Match", findings: "True" },
    { source: "Dow Jones", entityId: "DJ-88213", name: "Weak", face: "Not Match", findings: "False" },
    { source: "Acuris", entityId: "AC-55170", name: "Weak", face: "Not Match", findings: "False" },
];

const field = (name, existing, duplicate = existing) => ({ key: name, field: name, existing, duplicate });

export function getComparison(row) {
    const number = seededNumber(`${row.key}-client`, 100000, 999999);
    const records = RECORDS.map((record) => ({ ...record, key: record.entityId }));
    return {
        general: [
            field("Account No.", `ACC${number}`),
            field("Client No.", row.existingUid, row.newUid),
            field("Name", row.existingName, row.newName),
            field("Client Type", "Person"),
        ],
        case: [
            field("Location", "Shah Alam"),
            field("Assignee", "aisyah", "-"),
            field("Category", "PEP", "Sanction"),
            field("Justification", "No adverse finding", "-"),
            field("Attachment", "supporting_document.pdf", "-"),
        ],
        watchlist: [field("No. of Watchlist Record", 3, 2)],
        existingRecords: records,
        duplicateRecords: records.slice(0, 2),
    };
}
