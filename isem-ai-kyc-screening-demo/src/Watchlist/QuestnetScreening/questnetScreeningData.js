import { seededNumber } from "../../utils/seededRandom";

// Questnet Screening sample data. Figma shows "Value" placeholders; the values
// follow its columns and the two companies on the Screening Detail frame.

const ENTITIES = [
    { name: "ASIA GENERAL HOLDINGS LIMITED", number: "197100176E" },
    { name: "TOKIO MARINE INSURANCE SINGAPORE LTD.", number: "192300014M" },
    { name: "PACIFIC HARBOUR LOGISTICS PTE. LTD.", number: "201512345K" },
    { name: "LION CITY TRADING PTE. LTD.", number: "199804567D" },
    { name: "STRAITS MARINE ENGINEERING PTE. LTD.", number: "200309876H" },
    { name: "ORCHARD CAPITAL MANAGEMENT PTE. LTD.", number: "201023456W" },
    { name: "EASTERN STAR HOLDINGS LIMITED", number: "196700345N" },
    { name: "MERLION FOOD INDUSTRIES PTE. LTD.", number: "200711223R" },
];

const REQUESTERS = [
    { name: "Aisyah Rahman", id: "A001" },
    { name: "Hafiz Ismail", id: "A002" },
    { name: "Kumar Raj", id: "A003" },
    { name: "Abdullah Omar", id: "A004" },
];

const ROWS = 100;
const DAY = 24 * 60 * 60 * 1000;
const LATEST = Date.UTC(2025, 10, 28);

export function formatDate(time) {
    const date = new Date(time);
    const dd = String(date.getUTCDate()).padStart(2, "0");
    const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
    return `${dd}-${mm}-${date.getUTCFullYear()}`;
}

function makeRow(index) {
    const seed = `qn-${index}`;
    const number = 1100 - index;
    const requestedAt = LATEST - index * DAY;
    const entity = ENTITIES[seededNumber(`${seed}-entity`, 0, ENTITIES.length - 1)];
    const requester = REQUESTERS[seededNumber(`${seed}-by`, 0, REQUESTERS.length - 1)];
    // Every 5th order asks for two companies (Figma frame with two search records).
    const extra = index % 5 === 0 ? [ENTITIES[(ENTITIES.indexOf(entity) + 1) % ENTITIES.length]] : [];
    return {
        key: seed,
        orderId: `QN${number}`,
        requestedAt,
        requestedDate: formatDate(requestedAt),
        policyNo: `P${seededNumber(`${seed}-policy`, 1000000, 9999999)}`,
        requesterName: requester.name,
        requesterId: requester.id,
        entities: [entity, ...extra],
        requestedEntityName: entity.name,
        requestedEntityNumber: entity.number,
        fileRefNo: `FR${String(seededNumber(`${seed}-ref`, 1000, 9999))}`,
    };
}

// Kept for the whole visit, so a new screening stays in the list.
let store = Array.from({ length: ROWS }, (_, index) => makeRow(index));
let added = 0;

export function getScreenings() {
    return store;
}

export function findScreening(orderId) {
    return store.find((row) => row.orderId === orderId);
}

// New Screening: the searched company becomes the newest order.
export function addScreening({ rocNo, companyName, policyNo }) {
    added += 1;
    const now = Date.now();
    const known = ENTITIES.find((entity) =>
        entity.number === rocNo.trim().toUpperCase()
        || entity.name.toLowerCase() === companyName.trim().toLowerCase());
    const entity = known ?? {
        name: (companyName.trim() || "UNKNOWN COMPANY").toUpperCase(),
        number: rocNo.trim().toUpperCase() || "-",
    };
    const row = {
        key: `qn-new-${added}`,
        orderId: `QN${1100 + added}`,
        requestedAt: now,
        requestedDate: formatDate(now),
        policyNo: policyNo.trim() || "-",
        requesterName: "Compliance Officer",
        requesterId: "A001",
        entities: [entity],
        requestedEntityName: entity.name,
        requestedEntityNumber: entity.number,
        fileRefNo: `FR${String(9000 + added)}`,
    };
    store = [row, ...store];
    return row;
}

// Screening Detail -----------------------------------------------------------

const COUNTRIES = ["Singapore", "Malaysia", "Hong Kong"];
const COMPANY_TYPES = ["Private Company Limited by Shares", "Public Company Limited by Shares"];
const STREETS = ["Raffles Place", "Robinson Road", "Cecil Street", "Shenton Way", "Anson Road"];
const PEOPLE = ["Tan Wei Ming", "Lim Siew Ling", "Ong Boon Keat", "Nur Aisyah Binte Ali", "Rajesh Kumar", "Chen Jia Hui", "Muhammad Firdaus", "Wong Kar Lok"];
const FIRMS = ["KPMG LLP", "Ernst & Young LLP", "Deloitte & Touche LLP", "PricewaterhouseCoopers LLP"];
const ACTIVITIES = [
    ["64202", "Other holding companies"],
    ["65121", "General insurance"],
    ["46900", "Wholesale trade of a variety of goods"],
    ["52101", "Operation of general warehousing facilities"],
];

const pickFrom = (list, seed) => list[seededNumber(seed, 0, list.length - 1)];
const dateFrom = (seed, fromYear, toYear) =>
    formatDate(Date.UTC(seededNumber(`${seed}-y`, fromYear, toYear), seededNumber(`${seed}-m`, 0, 11), seededNumber(`${seed}-d`, 1, 28)));
const money = (seed, min, max) => seededNumber(seed, min, max).toLocaleString("en-US");

function rowsOf(seed, count, make) {
    return Array.from({ length: count }, (_, index) => ({ key: `${seed}-${index}`, ...make(`${seed}-${index}`, index) }));
}

// One company's Questnet record, seeded by its entity number.
export function getCompanyRecord(entity) {
    const seed = `company-${entity.number}`;
    const status = pickFrom(["Live Company", "Live Company", "Struck Off"], `${seed}-status`);
    return {
        details: [
            ["Entity Name", entity.name],
            ["Entity Number", entity.number],
            ["Registration Date", dateFrom(`${seed}-reg`, 1960, 2015)],
            ["Country of Incorporation", pickFrom(COUNTRIES, `${seed}-country`)],
            ["Change-of-Name Date", dateFrom(`${seed}-con`, 2000, 2020)],
            ["Former Entity Number", `${seededNumber(`${seed}-fen`, 190000000, 199999999)}X`],
            ["Type of Company", pickFrom(COMPANY_TYPES, `${seed}-type`)],
            ["Registered Office Address", `${seededNumber(`${seed}-no`, 1, 80)} ${pickFrom(STREETS, `${seed}-street`)} #${seededNumber(`${seed}-fl`, 2, 40)}-0${seededNumber(`${seed}-unit`, 1, 9)}`],
            ["Postal Code", String(seededNumber(`${seed}-postal`, 48000, 79999)).padStart(6, "0")],
            ["Change-of-Address Date", dateFrom(`${seed}-coa`, 2010, 2024)],
            ["Status", status],
            ["Status Date", dateFrom(`${seed}-sd`, 2015, 2025)],
        ],
        formerName: rowsOf(`${seed}-former`, 3, (s, i) => ({
            name: `${entity.name.split(" ")[0]} ${["HOLDINGS", "GROUP", "INVESTMENTS"][i]} PTE. LTD.`,
            date: dateFrom(s, 1990, 2020),
        })),
        activity: rowsOf(`${seed}-activity`, 2, (s, i) => ({
            name: ACTIVITIES[(seededNumber(`${seed}-act`, 0, 3) + i) % 4][1],
            code: ACTIVITIES[(seededNumber(`${seed}-act`, 0, 3) + i) % 4][0],
        })),
        amalgamation: rowsOf(`${seed}-amal`, 1, (s) => ({
            name: `${pickFrom(["EAST", "WEST", "NORTH"], s)} ${entity.name.split(" ")[1] ?? "TRADING"} PTE. LTD.`,
            date: dateFrom(s, 2005, 2022),
        })),
        liquidator: rowsOf(`${seed}-liq`, status === "Struck Off" ? 1 : 0, (s) => ({
            name: pickFrom(FIRMS, s),
            date: dateFrom(s, 2020, 2025),
        })),
        capital: rowsOf(`${seed}-capital`, 2, (s, i) => ({
            structure: ["Issued Ordinary", "Paid-Up Ordinary"][i],
            shares: money(`${seed}-shares`, 100000, 90000000),
            currency: "SGD",
            amount: money(`${s}-amount`, 100000, 90000000),
        })),
        charges: rowsOf(`${seed}-charge`, 2, (s, i) => ({
            date: dateFrom(s, 2005, 2024),
            number: `C${seededNumber(`${s}-no`, 200500000, 202499999)}`,
            charge: pickFrom(["All Monies", "Fixed and Floating", "Fixed Deposit"], s),
            secured: money(`${s}-sec`, 50000, 5000000),
            currency: "SGD",
            satisfiedType: i === 0 ? "Fully Satisfied" : "-",
            satisfiedDate: i === 0 ? dateFrom(`${s}-sat`, 2015, 2025) : "-",
        })),
        related: Object.fromEntries(RELATED_TABS.map(({ key }) => [key, rowsOf(`${seed}-${key}`, key === "auditor" ? 1 : seededNumber(`${seed}-${key}-n`, 1, 3), (s) => ({
            name: key === "auditor" || key === "publicAccountant" ? pickFrom(FIRMS, s) : pickFrom(PEOPLE, s),
            date: dateFrom(s, 2000, 2025),
        }))])),
        compliance: rowsOf(`${seed}-compliance`, 3, (s, i) => ({
            agm: dateFrom(`${seed}-agm-${2024 - i}`, 2024 - i, 2024 - i),
            ar: dateFrom(`${seed}-ar-${2024 - i}`, 2024 - i, 2024 - i),
            accounts: dateFrom(`${seed}-ac-${2023 - i}`, 2023 - i, 2023 - i),
        })),
    };
}

// Figma tab names on the Screening Detail frames.
export const DETAIL_TABS = [
    { key: "more", label: "More Details" },
    { key: "capital", label: "Capital Structure & Charges" },
    { key: "related", label: "Related Entities" },
    { key: "compliance", label: "Compliance Record" },
];

export const MORE_TABS = [
    { key: "formerName", label: "Former Name" },
    { key: "activity", label: "Activity" },
    { key: "amalgamation", label: "Amalgamation" },
    { key: "liquidator", label: "Liquidator" },
];

export const RELATED_TABS = [
    { key: "auditor", label: "Auditor" },
    { key: "officer", label: "Officer" },
    { key: "authorizedRepresentative", label: "Authorized Representative" },
    { key: "shareholder", label: "Shareholder" },
    { key: "owner", label: "Owner" },
    { key: "manager", label: "Manager" },
    { key: "publicAccountant", label: "Public Accountant" },
];
