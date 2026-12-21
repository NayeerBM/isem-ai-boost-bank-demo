import { seededNumber } from "../../utils/seededRandom";

// Batch Screening sample data. Figma shows "Value" placeholders; these values
// follow its columns (Batch ID, File Name, Total Hits, File Size (Bytes),
// Uploaded Date, Uploaded by, Status) and the order of its status chips.

export const BATCH_TABS = [
    { key: "ubo", label: "UBO Screening" },
    { key: "name", label: "Name Screening" },
];

export const BATCH_STATUS = {
    pending: "Pending",
    inProgress: "In Progress",
    completed: "Completed",
    error: "Error",
    archived: "Archived",
};

// Figma list order: 2 Pending, 2 In Progress, 4 Completed, 2 Error, then more.
const STATUS_ORDER = [
    BATCH_STATUS.pending,
    BATCH_STATUS.pending,
    BATCH_STATUS.inProgress,
    BATCH_STATUS.inProgress,
    BATCH_STATUS.completed,
    BATCH_STATUS.completed,
    BATCH_STATUS.completed,
    BATCH_STATUS.completed,
    BATCH_STATUS.error,
    BATCH_STATUS.error,
];

const UPLOADERS = ["abdullah", "hafiz", "kumar", "aisyah"];
// "Source" in the Archived list: Figma Upload Type > Output Type values.
const SOURCES = ["File", "System", "Both"];
// Figma pagination shows 10 pages of 10.
const ROWS_PER_TAB = 100;
const ARCHIVED_PER_TAB = 12;
const DAY = 24 * 60 * 60 * 1000;
const LATEST = Date.UTC(2025, 10, 28);

function formatDate(time) {
    const date = new Date(time);
    const dd = String(date.getUTCDate()).padStart(2, "0");
    const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
    return `${dd}-${mm}-${date.getUTCFullYear()}`;
}

function makeRow(tab, index, archived) {
    const seed = `${tab}-${archived ? "a" : "l"}-${index}`;
    const number = (archived ? 200 : 300) - index;
    const uploadedAt = LATEST - (index * 2 + (archived ? 40 : 0)) * DAY;
    const records = seededNumber(`${seed}-records`, 20, 900);
    return {
        key: seed,
        batchId: `${tab === "ubo" ? "UBO" : "NS"}-${String(number).padStart(5, "0")}`,
        fileName: `${tab === "ubo" ? "ubo" : "name"}_batch_${String(number).padStart(3, "0")}.xlsx`,
        source: SOURCES[seededNumber(`${seed}-source`, 0, SOURCES.length - 1)],
        totalHits: seededNumber(`${seed}-hits`, 0, records),
        totalRecords: records,
        fileSize: records * seededNumber(`${seed}-size`, 180, 260),
        uploadedAt,
        uploadedDate: formatDate(uploadedAt),
        uploadedBy: UPLOADERS[seededNumber(`${seed}-by`, 0, UPLOADERS.length - 1)],
        status: archived
            ? BATCH_STATUS.archived
            : STATUS_ORDER[index] ?? (index % 7 === 0 ? BATCH_STATUS.error : BATCH_STATUS.completed),
    };
}

function makeRows(tab, count, archived) {
    return Array.from({ length: count }, (_, index) => makeRow(tab, index, archived));
}

// Kept for the whole visit, so uploads and archive changes stay when the user
// moves between the list and the upload pages.
const store = Object.fromEntries(BATCH_TABS.map(({ key }) => [key, {
    list: makeRows(key, ROWS_PER_TAB, false),
    archived: makeRows(key, ARCHIVED_PER_TAB, true),
}]));
let uploads = 0;

export function getBatches(tab, view) {
    return store[tab][view];
}

// Completed batch -> Archived list (and back with its result kept).
export function archiveBatch(tab, key) {
    const row = store[tab].list.find((item) => item.key === key);
    store[tab].list = store[tab].list.filter((item) => item.key !== key);
    store[tab].archived = [{ ...row, status: BATCH_STATUS.archived, previous: row.status }, ...store[tab].archived];
}

export function unarchiveBatch(tab, key) {
    const row = store[tab].archived.find((item) => item.key === key);
    store[tab].archived = store[tab].archived.filter((item) => item.key !== key);
    store[tab].list = [{ ...row, status: row.previous ?? BATCH_STATUS.completed }, ...store[tab].list];
}

// Ingest (devtest): Pending -> In Progress -> Completed.
export function setBatchStatus(tab, key, status) {
    store[tab].list = store[tab].list.map((item) => (item.key === key ? { ...item, status } : item));
}

// A submitted upload starts as Pending at the top of its list.
export function addUploadedBatch(tab, files) {
    uploads += 1;
    const now = Date.now();
    const rows = files.map((file, index) => ({
        key: `upload-${uploads}-${index}`,
        batchId: `${tab === "ubo" ? "UBO" : "NS"}-${String(300 + uploads * 10 + index).padStart(5, "0")}`,
        fileName: file.name,
        source: file.source,
        totalHits: 0,
        totalRecords: 0,
        fileSize: file.size,
        uploadedAt: now,
        uploadedDate: formatDate(now),
        uploadedBy: "complianceofficerL1",
        status: BATCH_STATUS.pending,
    }));
    store[tab].list = [...rows, ...store[tab].list];
}
