import { seededNumber } from "../../utils/seededRandom";

const pick = (list, seed) => list[seededNumber(seed, 0, list.length - 1)];
const pad = (value) => String(value).padStart(2, "0");
const DAY = 24 * 60 * 60 * 1000;
const TODAY = Date.UTC(2025, 10, 28);
const dateText = (time) => {
    const date = new Date(time);
    return `${pad(date.getUTCDate())}-${pad(date.getUTCMonth() + 1)}-${date.getUTCFullYear()}`;
};

export const CURRENT_USER = "complianceofficerL1";
export const CASE_TABS = [
    { key: "my", label: "My Cases" },
    { key: "all", label: "All Cases" },
];
export const SUB_STATUS = ["Unassigned", "L1 Review Case", "Pending Document", "Escalated"];

const NAMES = ["Ahmad Ali Bin Ahmad Muhamad", "Tan Wei Ming", "Lim Siew Ling", "Rajesh Kumar", "Chen Jia Hui", "Muhammad Firdaus", "Wong Kar Lok", "Nur Aisyah Binte Ali"];
const USERS = [CURRENT_USER, "abdullah", "aisyah", "kumar"];

// The one company case of the sample list: it can be checked for UBO.
const COMPANY_CASE = {
    name: "Malayan Banking Sdn. Bhd.",
    ubo: { company: "Maybank", registrationNo: "00000000", documents: [], screened: null },
};

let cases = Array.from({ length: 160 }, (_, index) => {
    const seed = `workflow-${index}`;
    const createdAt = TODAY - (index + 1) * DAY;
    const status = pick(["Unassigned", "In Progress", "In Progress", "Closed"], `${seed}-status`);
    return {
        key: seed,
        masterCaseId: `MC${1200 - Math.floor(index / 2)}`,
        caseId: `WMC${1200 - index}`,
        createdAt,
        createdDate: dateText(createdAt),
        masterNo: `MST${seededNumber(`${seed}-master`, 100000, 999999)}`,
        clientNo: `CLN${seededNumber(`${seed}-client`, 100000, 999999)}`,
        name: NAMES[index % NAMES.length],
        status,
        subStatus: status === "Unassigned" ? SUB_STATUS[0] : pick(SUB_STATUS.slice(1), `${seed}-sub`),
        osDays: index + 1,
        assignee: index % 2 ? pick(USERS.slice(1), `${seed}-user`) : CURRENT_USER,
        level: pick(["Level 1", "Level 2"], `${seed}-level`),
        edd: index % 4 === 2,
        ...(index === 4 && COMPANY_CASE),
    };
});

// Cases built from a UBO screening are kept in the browser, so "Open in New Tab" finds them.
const BUILT_KEY = "isem-built-cases";
const saveBuilt = () => localStorage.setItem(BUILT_KEY, JSON.stringify(cases.filter((row) => row.built)));

function readBuilt() {
    try {
        return JSON.parse(localStorage.getItem(BUILT_KEY)) ?? [];
    } catch {
        return [];
    }
}

cases = [...readBuilt(), ...cases];

export function addCase({ name, ubo }) {
    const now = Date.now();
    const number = Math.max(...cases.map((row) => Number(row.caseId.slice(3)))) + 1;
    const record = {
        key: `built-${number}`,
        masterCaseId: `MC${number}`,
        caseId: `WMC${number}`,
        createdAt: now,
        createdDate: dateText(now),
        masterNo: `MST${seededNumber(`built-${number}-master`, 100000, 999999)}`,
        clientNo: `CLN${seededNumber(`built-${number}-client`, 100000, 999999)}`,
        name,
        status: "In Progress",
        subStatus: SUB_STATUS[0],
        osDays: 1,
        assignee: CURRENT_USER,
        level: "Level 1",
        edd: false,
        built: true,
        ubo,
    };
    cases = [record, ...cases];
    saveBuilt();
    return record;
}

export function getCases() {
    return cases;
}

export function findCase(caseId) {
    return cases.find((row) => row.caseId === caseId);
}

export function updateCase(caseId, values) {
    cases = cases.map((row) => (row.caseId === caseId ? { ...row, ...values } : row));
    saveBuilt();
}

export function getLogs(row) {
    return [
        { key: "updated", user: "abdullah", text: "Updated the case", details: [["Status", row.status], ["Sub Status", row.subStatus]], time: "24-09-2024 04:30pm" },
        {
            key: "created",
            user: "abdullah",
            text: "Created new case and added red flags",
            details: [
                ["Red Flag ID", "WM01, WM02, WM03"],
                ["Files Attached", "ODD Risk Check.pdf"],
                ["Justification", "Name and date of birth match a sanction record, further review is required."],
            ],
            time: "24-09-2024 04:32pm",
        },
        { key: "opened", user: "aisyah", text: "Opened the case", details: [], time: "23-09-2024 10:05am" },
    ];
}

export function getRedFlagRows(row) {
    return Array.from({ length: 12 }, (_, index) => {
        const seed = `${row.caseId}-flag-${index}`;
        return {
            key: seed,
            caseId: row.caseId,
            redFlagId: `WM${seededNumber(seed, 1000, 9999)}`,
            ruleCategory: pick(["Sanction", "PEP", "Media"], `${seed}-category`),
            ruleType: pick(["Name", "Country", "ID"], `${seed}-type`),
            scenario: pick(["EOD Screening", "KYC Screening"], `${seed}-scenario`),
            description: pick(["Name match", "Country risk"], `${seed}-text`),
            osDays: seededNumber(`${seed}-days`, 1, 90),
            createdDate: dateText(TODAY - seededNumber(`${seed}-date`, 1, 90) * DAY),
        };
    });
}

const MODULES = ["Client Profile", "Tx Monitoring", "Fraud"];

export function getHistory(row) {
    return Array.from({ length: 14 }, (_, index) => {
        const seed = `${row.caseId}-history-${index}`;
        const start = TODAY - seededNumber(`${seed}-date`, 100, 900) * DAY;
        const status = pick(["Unassigned", "In Progress", "Closed"], `${seed}-status`);
        return {
            key: seed,
            masterCaseId: `MC${seededNumber(`${seed}-master`, 500, 999)}`,
            caseId: `WMC${seededNumber(`${seed}-case`, 100, 999)}`,
            status,
            subStatus: status === "Unassigned" ? "Unassigned" : pick(SUB_STATUS.slice(1), `${seed}-sub`),
            createdDate: dateText(start),
            completedDate: status === "Closed" ? dateText(start + 20 * DAY) : "-",
        };
    });
}

export function getModuleCases(row, group) {
    return Array.from({ length: 13 }, (_, index) => {
        const seed = `${row.caseId}-${group}-${index}`;
        const createdAt = TODAY - seededNumber(`${seed}-date`, 5, 300) * DAY;
        return {
            key: seed,
            module: MODULES[Math.floor(index / 5)],
            caseId: `CS${seededNumber(`${seed}-case`, 1000, 9999)}`,
            createdDate: dateText(createdAt),
            masterNo: row.masterNo,
            clientNo: row.clientNo,
            name: row.name,
            status: pick(["Unassigned", "In Progress"], `${seed}-status`),
            subStatus: pick(SUB_STATUS, `${seed}-sub`),
            osDays: seededNumber(`${seed}-days`, 1, 200),
            assignee: pick(USERS.slice(1), `${seed}-user`),
            level: "Level 1",
        };
    });
}

export function getAdverseMedia(row) {
    return Array.from({ length: 12 }, (_, index) => {
        const seed = `${row.caseId}-media-${index}`;
        const days = seededNumber(`${seed}-date`, 1, 120);
        return {
            key: seed,
            matchId: `AM${seededNumber(seed, 10000, 99999)}`,
            matchDate: dateText(TODAY - days * DAY),
            total: seededNumber(`${seed}-total`, 3, 12),
            status: days > 90 ? "Expired" : "Active",
        };
    });
}

export function getHeadlines(match) {
    return Array.from({ length: match.total }, (_, index) => {
        const seed = `${match.key}-headline-${index}`;
        return {
            key: seed,
            headlineId: `HL${seededNumber(seed, 1000, 9999)}`,
            type: pick(["Fraud", "Money Laundering", "Corruption"], `${seed}-type`),
            title: pick(["Court hears case against director", "Regulator fines trading firm", "Company named in investigation"], `${seed}-title`),
            status: match.status,
            published: match.matchDate,
        };
    });
}

export const KYC_TABS = [
    { key: "customer", label: "Customer", columns: [["clientNo", "Client No."], ["name", "Name"], ["idNo", "ID No."], ["birthDate", "Date of Birth"], ["country", "Country"]] },
    { key: "account", label: "Account", columns: [["accountNo", "Account No."], ["product", "Product"], ["opened", "Opened Date"], ["status", "Status"]] },
    { key: "transaction", label: "Transaction", columns: [["reference", "Reference"], ["date", "Date"], ["type", "Type"], ["amount", "Amount"]] },
    { key: "address", label: "Address", columns: [["type", "Type"], ["address", "Address"], ["postal", "Postal Code"], ["country", "Country"]] },
    { key: "ubo", label: "UBOs", columns: [["name", "Name"], ["idNo", "ID No."], ["share", "Shareholding"], ["country", "Country"]] },
];

export function getKyc(row, key) {
    const number = seededNumber(`${row.caseId}-kyc`, 100000, 999999);
    return {
        customer: [{ key: "1", clientNo: row.clientNo, name: row.name, idNo: `S${number}A`, birthDate: "14-02-1980", country: "Malaysia" }],
        account: [
            { key: "1", accountNo: `1${number}`, product: "Savings", opened: "03-05-2019", status: "Active" },
            { key: "2", accountNo: `2${number}`, product: "Loan", opened: "11-08-2021", status: "Active" },
        ],
        transaction: [],
        address: [{ key: "1", type: "Residential", address: "12 Jalan Ampang", postal: "50450", country: "Malaysia" }],
        ubo: [],
    }[key];
}
