import { seededNumber } from "../../utils/seededRandom";

export const UPLOAD_STATUS = {
    pending: "Pending",
    inProgress: "In Progress",
    completed: "Completed",
    error: "Error",
    archived: "Archived",
};

const STATUS_ORDER = ["pending", "pending", "inProgress", "inProgress", "completed", "completed", "completed", "completed", "error", "error"];

export const SOURCE_OPTIONS = ["Internal Blacklist", "Internal Watchlist", "Law Enforcement", "Regulatory List"];

const UPLOADERS = ["abdullah", "hafiz", "kumar", "aisyah"];
const DAY = 24 * 60 * 60 * 1000;
const LATEST = Date.UTC(2025, 10, 28);

function formatDate(time) {
    return new Date(time).toISOString().slice(0, 10).split("-").reverse().join("-");
}

function makeRow(index, archived) {
    const seed = `internal-${archived ? "a" : "l"}-${index}`;
    const number = (archived ? 200 : 300) - index;
    const uploadedAt = LATEST - (index * 2 + (archived ? 40 : 0)) * DAY;
    const records = seededNumber(`${seed}-records`, 20, 900);
    const status = STATUS_ORDER[index] ?? (index % 7 === 0 ? "error" : "completed");
    return {
        key: seed,
        batchId: `IU-${String(number).padStart(5, "0")}`,
        source: SOURCE_OPTIONS[seededNumber(`${seed}-source`, 0, SOURCE_OPTIONS.length - 1)],
        fileName: `internal_list_${number}.xlsx`,
        totalRecords: records,
        fileSize: records * seededNumber(`${seed}-size`, 180, 260),
        uploadedAt,
        uploadedDate: formatDate(uploadedAt),
        uploadedBy: UPLOADERS[seededNumber(`${seed}-by`, 0, UPLOADERS.length - 1)],
        status: archived ? UPLOAD_STATUS.archived : UPLOAD_STATUS[status],
    };
}

const store = {
    list: Array.from({ length: 100 }, (_, index) => makeRow(index, false)),
    archived: Array.from({ length: 12 }, (_, index) => makeRow(index, true)),
};
let uploads = 0;

export function getUploads(view) {
    return store[view];
}

export function setUploadStatus(key, status) {
    store.list = store.list.map((row) => (row.key === key ? { ...row, status } : row));
}

export function archiveUpload(key) {
    const row = store.list.find((item) => item.key === key);
    store.list = store.list.filter((item) => item.key !== key);
    store.archived = [{ ...row, status: UPLOAD_STATUS.archived, previous: row.status }, ...store.archived];
}

export function unarchiveUpload(key) {
    const row = store.archived.find((item) => item.key === key);
    store.archived = store.archived.filter((item) => item.key !== key);
    store.list = [{ ...row, status: row.previous ?? UPLOAD_STATUS.completed }, ...store.list];
}

export function addUploads(source, files) {
    uploads += 1;
    const now = Date.now();
    store.list = [
        ...files.map((file, index) => ({
            key: `internal-new-${uploads}-${index}`,
            batchId: `IU-${String(300 + uploads * 10 + index).padStart(5, "0")}`,
            source,
            fileName: file.name,
            totalRecords: 0,
            fileSize: file.size,
            uploadedAt: now,
            uploadedDate: formatDate(now),
            uploadedBy: "complianceofficerL1",
            status: UPLOAD_STATUS.pending,
        })),
        ...store.list,
    ];
}
