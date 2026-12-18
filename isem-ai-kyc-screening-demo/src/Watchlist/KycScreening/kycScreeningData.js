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
    // Figma has no divider between Category Filter and Search Image while both are
    // collapsed; the Expanded frame shows one when either of them is open.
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
// slug: the document value in the Search Results and View Sample URLs.
export const DOCUMENT_TYPES = [
    {
        key: "companyProfile",
        slug: "company-profile",
        title: "Company Profile",
        description: "Retrieve company's registered details, registration information, and corporate information.",
        credit: 250,
    },
    {
        key: "businessProfile",
        slug: "business-profile",
        title: "Business Profile",
        description: "Retrieve company's operational background, industry classification and financial summary.",
        credit: 300,
    },
    {
        key: "shareholderAnalysis",
        slug: "shareholder-analysis",
        title: "Shareholder Analysis",
        description: "Retrieve shareholder information and ownership analysis.",
        disabled: true,
    },
];

// Name Screening section options, copied from devtest on 2026-12-18.
// Values Figma shows (Identity Number, Others) replace the devtest wording.
export const ID_TYPE_OPTIONS = [
    "Identity Number",
    "Old ID no.",
    "Passport no.",
    "Social ID",
    "Driving license ID",
    "Other ID no.",
];
export const COUNTRY_OPTIONS = [
    // Sample only: devtest lists 253 countries, the real list comes from the API.
    "Abkhazia",
    "Afghanistan",
    "Åland Islands",
    "Albania",
    "Algeria",
    "American Samoa",
    "Andorra",
    "Angola",
    "Anguilla",
    "Antarctica",
    "Antigua and Barbuda",
    "Argentina",
];
export const DIFFERENCE_OPTIONS = [
    "-",
    "+",
    "+/-",
];
export const COUNT_OPTIONS = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
];
export const ENTITY_TYPE_OPTIONS = [
    "Entity",
    "Person",
];
export const GENDER_OPTIONS = [
    "Female",
    "Male",
    "Not Applicable",
];
export const PEP_OPTIONS = [
    "All PEP & RCA Lists",
    "City Mayors",
    "Embassy & Consular Staff",
    "Heads & Deputies State/National Government",
    "Heads & Deputy Heads of Regional Government",
    "International Organisation Officials",
    "International Sporting Organisation Officials",
    "Local Public Officials",
    "Members of the National Legislature",
    "National Government Ministers",
    "Other",
    "Political Party Officials",
    "Political Pressure and Labour Group Officials",
    "Regional Government Ministers",
    "Relative or Close Associate (RCA)",
    "Religious Leaders",
    "Senior Civil Servants-National Government",
    "Senior Civil Servants-Regional Government",
    "Senior Members of the Armed Forces",
    "Senior Members of the Judiciary",
    "Senior Members of the Police Services",
    "Senior Members of the Secret Services",
    "State Agency Officials",
    "State Corporation Executives",
];
export const SPECIAL_INTEREST_OPTIONS = [
    "All Special Interest Category Lists",
    "Corruption (SIE)",
    "Corruption (SIP)",
    "Enhanced Country Risk (SIE)",
    "Enhanced Country Risk (SIP)",
    "Financial Crime (SIE)",
    "Financial Crime (SIP)",
    "Organised Crime (SIE)",
    "Organised Crime (SIP)",
    "Organised Crime Japan (SIE)",
    "Organised Crime Japan (SIP)",
    "Other Exclusion Lists (SIE)",
    "Other Exclusion Lists (SIP)",
    "Other Official Lists (SIE)",
    "Other Official Lists (SIP)",
    "Sanctions Control and Ownership (SIE)",
    "Sanctions Lists (SIE)",
    "Sanctions Lists (SIP)",
    "Tax Crime (SIP)",
    "Terror (SIE)",
    "Terror (SIP)",
    "Trafficking (SIE)",
    "Trafficking (SIP)",
    "War Crimes (SIE)",
    "War Crimes (SIP)",
];
export const SANCTION_COUNTRY_OPTIONS = [
    // Sample only: devtest lists 378 sanction lists, the real list comes from the API.
    "ABE (France) Warnings (SIE)(Current)",
    "ABE (France) Warnings (SIP)(Current)",
    "ACF (Italy) Defaulting intermediaries (SIE)(Current)",
    "ACF (Italy) Defaulting intermediaries (SIP)(Current)",
    "Action Fraud (UK) News and Alerts (SIE)(Current)",
    "Action Fraud (UK) News and Alerts (SIP)(Current)",
    "AFM (Netherlands) Enforcement Orders (SIE)(Current)",
    "AFM (Netherlands) Enforcement Orders (SIP)(Current)",
    "African Development Bank Group (AFDB) List of Debarred Entities (SIE)(Current)",
    "African Development Bank Group (AFDB) List of Debarred Entities (SIP)(Current)",
    "AGCM (Italy) - Proceedings Related to Competition (SIE)(Current)",
    "AGCM (Italy) - Proceedings Related to Competition (SIP)(Current)",
];
export const PURPOSE_OPTIONS = [
    "Others",
    "Remediation exercises",
    "Update to policies",
];
export const SAMPLE_ATTACHMENTS = [
    // Dummy files from the Figma frame.
    "Attachment_Name_1.pdf",
    "Attachment_NameName_2.pdf",
];
