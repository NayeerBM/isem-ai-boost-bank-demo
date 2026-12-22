import moment from "moment";
import { seededNumber } from "../../utils/seededRandom";

export const DOCUMENTS = {
    "company-profile": { title: "Company Profile", expiresIn: 7, tabs: ["corporate", "directors", "shareholders", "charges", "financial"] },
    "business-profile": { title: "Business Profile", expiresIn: 3, tabs: ["corporate"] },
    "shareholder-analysis": { title: "Shareholder Analysis", expiresIn: 5, tabs: ["corporate", "shareholders", "analysis"] },
};

export const UBO_TABS = [
    { key: "corporate", label: "Corporate Info" },
    { key: "directors", label: "Directors & Officers" },
    { key: "shareholders", label: "Shareholders" },
    { key: "charges", label: "Company Charges" },
    { key: "financial", label: "Financial Summary" },
    { key: "analysis", label: "Analysis" },
];

export const CATEGORY_LABELS = { directors: "Directors & Officers", shareholders: "Shareholders", charges: "Company Charges" };

const money = (value) => `RM ${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

const DIRECTORS = [
    { name: "Liew Boon Yen", idReference: "00000111", address: "Kuala Lumpur", designation: "CEO", appointedDate: "12-03-2018" },
    { name: "Peter Ong", idReference: "00000222", address: "Petaling Jaya", designation: "CCO", appointedDate: "05-07-2020" },
    { name: "Cindy Handoko", idReference: "00000333", address: "Shah Alam", designation: "Vice President", appointedDate: "21-01-2022" },
];
const SHAREHOLDERS = [
    { name: "Cindy Handoko", idReference: "00000333", share: 120000 },
    { name: "Tan Swee Jye", idReference: "00000444", share: 120000 },
    { name: "Amanah Capital Sdn. Bhd.", idReference: "20180145", share: 95000 },
    { name: "Lim Chee Keong", idReference: "00000555", share: 64000 },
];
const CHARGES = [
    { name: "Kayallvily", total: 7600, status: "Unsatisfied", createdDate: "14-02-2019" },
    { name: "Maryam Adzra", total: 8000, status: "Satisfied", createdDate: "03-06-2019" },
    { name: "Hong Leong Finance", total: 12500, status: "Satisfied", createdDate: "19-09-2020" },
    { name: "RHB Trustees", total: 9400, status: "Unsatisfied", createdDate: "27-11-2020" },
    { name: "Farah Nadia", total: 6100, status: "Satisfied", createdDate: "08-04-2021" },
    { name: "Public Bank", total: 15300, status: "Unsatisfied", createdDate: "16-08-2022" },
    { name: "Wong Mei Ling", total: 5200, status: "Satisfied", createdDate: "30-01-2023" },
];

const MATCHED = ["directors-0", "shareholders-0", "charges-0"];

export function getUboRecord(name, registrationNo = "00000000") {
    return {
        name,
        registrationNo,
        master: [
            ["Company Name", name],
            ["Previous Company Name", "-"],
            ["Changed Date", "-"],
            ["Registration No.", registrationNo],
            ["Incorporation Date", "31-05-1960"],
            ["Type", "Limited by shares"],
            ["Status", "Existing"],
            ["Nature of Business", "Banking services"],
        ],
        address: [
            ["Registered Address", "Menara Maybank, 100 Jalan Tun Perak"],
            ["Business Address", "100 Jalan Tun Perak"],
            ["Registered Postcode", "50050"],
            ["Business Postcode", "50050"],
            ["Country of Origin", "Malaysia"],
        ],
        capital: [{
            key: "capital",
            total: money(64528000),
            ordinary: money(25768000),
            ordinaryNonCash: money(34634000),
            reference: "0",
            referenceNonCash: "0",
            others: "0",
            othersNonCash: "0",
        }],
        business: [
            ["Principal Place of Business", "Kuala Lumpur"],
            ["Business Ownership", "Company"],
            ["Business Start Date", "31-05-1960"],
            ["Registration Date", "31-05-1960"],
            ["Business Expiry Date", "31-05-2030"],
            ["Status", "Active"],
            ["Business Type", "Banking"],
            ["Branch Information", "350 branches"],
        ],
        owner: [
            ["Name", "Liew Boon Yen"],
            ["Residential Address", "Kuala Lumpur"],
            ["ID Reference (New)", "00000111"],
            ["ID Reference (Old)", "-"],
            ["Date of Birth", "14-02-1970"],
            ["Race", "Chinese"],
            ["Gender", "Male"],
            ["Nationality", "Malaysian"],
            ["Entry Date", "12-03-2018"],
        ],
        financial: [
            ["Auditor", "Ernst & Young PLT"],
            ["Auditor Address", "Kuala Lumpur"],
            ["Exempt Private Company", "No"],
            ["Financial Year End", "31-12-2025"],
            ["Unqualified Reports", "Yes"],
            ["Consolidated Accounts", "Yes"],
            ["Tabulated Date", "28-02-2026"],
        ],
        balance: [
            ["Non-Current Assets", money(48200000)],
            ["Current Assets", money(31500000)],
            ["Non-Current Liabilities", money(12800000)],
            ["Current Liabilities", money(9400000)],
            ["Share Capital", money(64528000)],
            ["Reserve", money(4100000)],
            ["Retain Earning", money(8700000)],
            ["Minority Interest", money(620000)],
        ],
        income: [
            ["Revenue", money(27400000)],
            ["Profit/(loss) before tax", money(9100000)],
            ["Profit/(loss) after tax", money(7050000)],
            ["Net dividend", money(2300000)],
            ["Minority Interest", money(180000)],
        ],
        analysis: [
            { key: "a0", group: "Citizens who are Malays & Natives", share: money(3602363), percentage: 51.74 },
            { key: "a1", group: "Citizens who are Non-Malays & Non-Natives", share: money(1840210), percentage: 26.43 },
            { key: "a2", group: "Foreigners", share: money(1012480), percentage: 14.54 },
            { key: "a3", group: "Others", share: money(507340), percentage: 7.29 },
        ],
        directors: DIRECTORS.map((row, index) => ({ key: `directors-${index}`, ...row })),
        shareholders: SHAREHOLDERS.map(({ share, ...row }, index) => ({ key: `shareholders-${index}`, ...row, share: money(share) })),
        charges: CHARGES.map(({ total, ...row }, index) => ({ key: `charges-${index}`, no: String(index + 1).padStart(2, "0"), ...row, total: money(total) })),
    };
}

const ROLE = { directors: "designation", shareholders: "share", charges: "total" };
const ROLE_SUFFIX = { directors: "", shareholders: " Share Total", charges: " Total Charges" };

export function getPeople(record) {
    return Object.keys(CATEGORY_LABELS).flatMap((category) => record[category].map((row) => ({
        key: row.key,
        name: row.name,
        idReference: row.idReference ?? "-",
        category: CATEGORY_LABELS[category],
        role: `${row[ROLE[category]].replace("RM ", "RM")}${ROLE_SUFFIX[category]}`,
    })));
}

export function getHits(personKey) {
    if (!MATCHED.includes(personKey)) return [];
    return ["Strong", "Weak"].map((nameMatch, index) => {
        const seed = `${personKey}-${index}`;
        return {
            key: seed,
            source: ["World-Check", "Dow Jones"][index],
            entityId: `E${seededNumber(seed, 10000, 99999)}`,
            nameMatch,
            findings: "-",
            idReference: `0000${seededNumber(`${seed}-id`, 1000, 9999)}`,
            birthDate: ["14-02-1970", "09-11-1974"][index],
            entityType: "Person",
            gender: ["Male", "Female"][index],
            country: ["Malaysia", "Singapore"][index],
            category: ["PEP", "Sanction"][index],
        };
    });
}

// Screening result of the chosen people: one row each, with the number of hits.
export function screenPeople(record, keys) {
    const rows = getPeople(record)
        .filter((row) => !keys || keys.includes(row.key))
        .map((row) => {
            const hits = getHits(row.key);
            const strong = hits.filter((hit) => hit.nameMatch === "Strong").length;
            return { ...row, total: hits.length, strong, weak: hits.length - strong, result: hits.length ? "Match" : "No Match" };
        });
    return { rows, match: rows.filter((row) => row.total > 0), noMatch: rows.filter((row) => row.total === 0) };
}

const STAMP = "DD-MM-YYYY hh:mm:ssa";

export function newDocument(slug) {
    const now = moment();
    return {
        key: slug,
        slug,
        title: DOCUMENTS[slug].title,
        requested: now.format(STAMP),
        expiry: now.clone().add(DOCUMENTS[slug].expiresIn, "days").format("DD-MM-YYYY [00:00:00am]"),
    };
}

export function documentText(record, slugs) {
    const has = (tab) => slugs.some((slug) => DOCUMENTS[slug].tabs.includes(tab));
    const pairs = (title, items) => [title, ...items.map((item) => item.map((value) => `"${value}"`).join(",")), ""];
    const list = (title, rows, keys) => [title, ...rows.map((row) => keys.map((key) => `"${row[key]}"`).join(",")), ""];
    return [
        ...pairs("Master Information", record.master),
        ...(slugs.includes("business-profile") ? [...pairs("Business Information", record.business), ...pairs("Current Owner", record.owner)] : []),
        ...(has("directors") ? list("Directors & Officers", record.directors, ["name", "idReference", "address", "designation", "appointedDate"]) : []),
        ...(has("shareholders") ? list("Shareholders", record.shareholders, ["name", "idReference", "share"]) : []),
        ...(has("charges") ? list("Company Charges", record.charges, ["no", "name", "total", "status", "createdDate"]) : []),
        ...(has("financial") ? [...pairs("Financial Information", record.financial), ...pairs("Balance Sheet", record.balance), ...pairs("Income Statement", record.income)] : []),
        ...(has("analysis") ? list("Analysis", record.analysis, ["group", "share", "percentage"]) : []),
    ].join("\n");
}
