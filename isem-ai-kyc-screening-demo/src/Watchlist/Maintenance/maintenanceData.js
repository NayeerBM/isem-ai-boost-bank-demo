import { formatDate } from "../../utils/formatDate";
import { seededNumber } from "../../utils/seededRandom";

const pick = (list, seed) => list[seededNumber(seed, 0, list.length - 1)];
const pad = (value) => String(value).padStart(2, "0");
const dateOf = (seed, from, to) =>
    `${pad(seededNumber(`${seed}-d`, 1, 28))}-${pad(seededNumber(`${seed}-m`, 1, 12))}-${seededNumber(`${seed}-y`, from, to)}`;

export const EXPOSURES = ["High", "Medium", "Low", "No Exposure"];

const NAMES = ["Tan Wei Ming", "Lim Siew Ling", "Ong Boon Keat", "Rajesh Kumar", "Chen Jia Hui", "Muhammad Firdaus", "Wong Kar Lok", "Nur Aisyah"];
const SCENARIOS = ["Name Screening", "Periodic Review", "Batch Screening"];
const SCENARIO_TEXT = ["Potential match with watchlist", "Client details updated", "Match with sanction list"];

const CASES = Array.from({ length: 36 }, (_, index) => {
    const seed = `case-${index}`;
    return {
        key: seed,
        number: 1036 - index,
        caseId: `WMC${1036 - index}`,
        name: NAMES[index % NAMES.length],
        status: pick(["Open", "In Progress", "Closed"], `${seed}-status`),
        subStatus: pick(["Pending review", "Escalated", "Resolved"], `${seed}-sub`),
        createdDate: dateOf(seed, 2025, 2025),
    };
});

export function findCases(name, caseId) {
    const text = name.trim().toLowerCase();
    return CASES.filter((row) => (!text || row.name.toLowerCase().includes(text)) && (!caseId || row.number === Number(caseId)));
}

export function getRedFlags(caseId) {
    return Array.from({ length: seededNumber(`${caseId}-flags`, 2, 3) }, (_, index) => {
        const type = seededNumber(`${caseId}-${index}-type`, 0, SCENARIOS.length - 1);
        return {
            key: `${caseId}-${index}`,
            redFlagId: `WM${seededNumber(`${caseId}-${index}`, 2000, 9999)}`,
            ruleCategory: pick(["Sanction", "PEP", "Adverse Media"], `${caseId}-${index}-flag`),
            scenarioType: SCENARIOS[type],
            description: SCENARIO_TEXT[type],
            createdDate: dateOf(`${caseId}-${index}`, 2025, 2025),
        };
    });
}

const updates = {};

export function getMatches(redFlag) {
    return Array.from({ length: 12 }, (_, index) => {
        const seed = `${redFlag}-match-${index}`;
        return {
            key: seed,
            source: pick(["World-Check", "Dow Jones", "Acuris"], `${seed}-source`),
            entityId: `E${seededNumber(`${seed}-id`, 10000, 99999)}`,
            nameMatch: index % 4 === 3 ? "Weak" : "Strong",
            faceMatch: index % 4 === 3 ? "Not Match" : "Match",
            name: pick(NAMES, `${seed}-name`),
            idReference: `ID${seededNumber(`${seed}-ref`, 100000, 999999)}`,
            birthDate: dateOf(seed, 1950, 1999),
            entityType: "Person",
            gender: pick(["Male", "Female"], `${seed}-gender`),
            country: pick(["Malaysia", "Singapore", "Indonesia"], `${seed}-country`),
            category: pick(["PEP", "Sanction", "SIC"], `${seed}-category`),
            findings: "-",
            exposure: undefined,
            justification: "",
            ...updates[seed],
        };
    });
}

export function updateMatch(key, values) {
    updates[key] = values;
}

export const ALL_PEP = "All Politically Exposed Person List";
export const ALL_SIC = "All Special Interest Category List";
export const PEP_LIST = [ALL_PEP, "Head of State", "National Government Minister", "Member of Parliament", "Senior Civil Servant", "Embassy Staff"];
export const SIC_LIST = [ALL_SIC, "Corruption (SIE)", "Corruption (SIP)", "Enhanced Country Risk (SIE)", "Financial Crime (SIE)", "Financial Crime (SIP)"];
export const SANCTION_LIST = [
    { name: "UN Consolidated List", current: true },
    { name: "OFAC SDN List", current: true },
    { name: "EU Consolidated List", current: true },
    { name: "MAS Financial Sanctions", current: true },
    { name: "UK Legacy List", current: false },
    { name: "OFAC Libya List", current: false },
];

let categories = Array.from({ length: 6 }, (_, index) => ({
    key: String(index + 1),
    number: index + 1,
    description: ["PEP screening", "Sanction only", "Financial crime", "Full screening", "High risk clients", "Employee screening"][index],
    createdDate: dateOf(`category-${index}`, 2024, 2024),
    updatedDate: dateOf(`category-${index}`, 2025, 2025),
    pep: index % 2 ? [] : [PEP_LIST[index % 5 + 1]],
    sic: index % 3 ? [SIC_LIST[index % 5 + 1]] : [],
    sanction: [SANCTION_LIST[index % 4].name],
}));

const today = () => formatDate(Date.now());

export function getCategories() {
    return categories;
}

export function saveCategory(values, editing) {
    if (!editing && categories.some((row) => row.number === values.number)) return false;
    const old = categories.find((row) => row.number === values.number);
    const row = { ...values, key: String(values.number), createdDate: old?.createdDate ?? today(), updatedDate: today() };
    categories = old ? categories.map((item) => (item === old ? row : item)) : [...categories, row];
    return true;
}

export function removeCategory(key) {
    categories = categories.filter((row) => row.key !== key);
}
