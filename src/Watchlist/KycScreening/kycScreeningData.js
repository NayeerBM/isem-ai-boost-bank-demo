import moment from "moment";
import { seededNumber } from "../../utils/seededRandom";

// Dummy screening history. Row 1 of the UBO list is the Figma row; the
// rest follow the Figma formats ("Name, 00000000" / dd-mm-yyyy / user).

export const HISTORY_TABS = [
    { key: "ubo", label: "UBO Screening" },
    { key: "name", label: "Name Screening" },
];

export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

const COMPANIES = [
    "Maybank",
    "CIMB Group",
    "Public Bank",
    "RHB Bank",
    "Hong Leong Bank",
    "AmBank",
    "Petronas",
    "Tenaga Nasional",
    "Axiata",
    "Sime Darby",
    "Genting",
    "IHH Healthcare",
    "Maxis",
    "Digi",
    "Press Metal",
];

const PEOPLE = [
    "Ahmad bin Ismail",
    "Tan Wei Ming",
    "Siti Aminah",
    "Lim Chee Keong",
    "Nurul Huda",
    "Rajesh Kumar",
    "Wong Mei Ling",
    "Mohd Faizal",
    "Chong Kah Wai",
    "Aisyah Rahman",
    "Lee Boon Hock",
    "Farah Nadia",
];

const USERS = ["abdullah", "hafiz", "farid", "aisyah", "kumar", "weiling"];

const TOTAL_ROWS = 100;
const LAST_DATE = moment("2025-11-24", "YYYY-MM-DD");

function pick(list, seed) {
    return list[seededNumber(seed, 0, list.length - 1)];
}

function buildRows(tab) {
    return Array.from({ length: TOTAL_ROWS }, (_, index) => {
        const seed = `${tab}-${index}`;
        const company = pick(COMPANIES, `${seed}-name`);
        const registrationNo = String(seededNumber(`${seed}-no`, 0, 99999999)).padStart(8, "0");
        const parameter = tab === "ubo"
            ? `${company}, ${registrationNo}`
            : pick(PEOPLE, `${seed}-name`);
        const date = LAST_DATE.clone().subtract(index * 3 + seededNumber(`${seed}-day`, 0, 2), "days");

        return {
            key: seed,
            parameter,
            // UBO search values, filled into Match Selection.
            ...(tab === "ubo" && { company, registrationNo }),
            screenedDate: date.format("DD-MM-YYYY"),
            screenedAt: date.valueOf(),
            screenedBy: pick(USERS, `${seed}-user`),
            // Figma: the latest search is Active, older ones are Expired.
            status: index === 0 ? "Active" : "Expired",
        };
    });
}

export const HISTORY_ROWS = {
    ubo: [
        {
            key: "ubo-0",
            parameter: "Maybank, 00000000",
            company: "Maybank",
            registrationNo: "00000000",
            screenedDate: "24-11-2025",
            screenedAt: LAST_DATE.valueOf(),
            screenedBy: "abdullah",
            status: "Active",
        },
        ...buildRows("ubo").slice(1),
    ],
    name: buildRows("name"),
};

export const NAME_SECTIONS = [
    { key: "searchId", title: "Search ID" },
    { key: "searchFilter", title: "Search Filter" },
    { key: "categoryFilter", title: "Category Filter" },
    // Figma has no divider between Category Filter and Search Image.
    { key: "searchImage", title: "Search Image", noDivider: true },
    { key: "screeningPurpose", title: "Screening Purpose" },
];

export const NAME_SETTINGS = [
    { key: "passport", label: "Enable Passport Verification" },
    { key: "countryRisk", label: "Enable Country Risk Check" },
    { key: "adverseMedia", label: "Enable Adverse Media Screening" },
];

// UBO Match Selection. Registered names of the dummy companies; the first
// match is the searched company (Figma: Maybank -> Malayan Banking Sdn. Bhd.).
const REGISTERED_NAMES = {
    "Maybank": "Malayan Banking Sdn. Bhd.",
    "CIMB Group": "CIMB Group Holdings Berhad",
    "Public Bank": "Public Bank Berhad",
    "RHB Bank": "RHB Bank Berhad",
    "Hong Leong Bank": "Hong Leong Bank Berhad",
    "AmBank": "AmBank (M) Berhad",
    "Petronas": "Petroliam Nasional Berhad",
    "Tenaga Nasional": "Tenaga Nasional Berhad",
    "Axiata": "Axiata Group Berhad",
    "Sime Darby": "Sime Darby Berhad",
    "Genting": "Genting Berhad",
    "IHH Healthcare": "IHH Healthcare Berhad",
    "Maxis": "Maxis Berhad",
    "Digi": "Digi.Com Berhad",
    "Press Metal": "Press Metal Aluminium Holdings Berhad",
};

export const MATCH_SOURCE = "Infomina";

// Two matches like Figma, or none (NO MATCH FOUND) for about one search in
// four. The Figma search (Maybank, 00000000) always matches.
export function findMatches(company, registrationNo) {
    const name = REGISTERED_NAMES[company];
    const seed = `${company}-${registrationNo}`;
    const isFigmaSearch = company === "Maybank" && registrationNo === "00000000";
    if (!name || (!isFigmaSearch && seededNumber(`${seed}-match`, 0, 3) === 0)) {
        return [];
    }
    const otherNo = String(seededNumber(`${seed}-other`, 0, 99999999)).padStart(8, "0");
    return [
        { key: `${seed}-0`, source: MATCH_SOURCE, name, registrationNo },
        { key: `${seed}-1`, source: MATCH_SOURCE, name: `${company} Holdings Sdn. Bhd.`, registrationNo: otherNo },
    ];
}

// Document types. Shareholder Analysis is greyed out in Figma (no credit).
export const DOCUMENT_TYPES = [
    {
        key: "companyProfile",
        title: "Company Profile",
        description: "Retrieve company's registered details, registration information, and corporate information.",
        credit: 250,
    },
    {
        key: "businessProfile",
        title: "Business Profile",
        description: "Retrieve company's operational background, industry classification and financial summary.",
        credit: 300,
    },
    {
        key: "shareholderAnalysis",
        title: "Shareholder Analysis",
        description: "Retrieve shareholder information and ownership analysis.",
        disabled: true,
    },
];
