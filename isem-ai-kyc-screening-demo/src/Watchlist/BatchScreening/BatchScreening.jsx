import { useMemo, useState } from "react";
import { Button, Input, message, Pagination, Select, Table, Tag, Tooltip } from "antd";
import { useSearchParams } from "react-router-dom";
import useLoading from "../../hooks/useLoading";
import {
    BatchArchiveToolIcon,
    BatchUploadIcon,
    FileDownloadIcon,
    FileScanIcon,
    LoadingIcon,
    RowArchiveIcon,
    SearchIcon,
    TemplateDocumentIcon,
} from "../../assets/SVGIcon/SVGLogo";
import FilterPopover from "../KycScreening/FilterPopover/FilterPopover";
import { PAGE_SIZE_OPTIONS } from "../KycScreening/kycScreeningData";
import { BATCH_UPLOAD_PATH } from "../../routePaths";
import { applyFilter } from "../../utils/applyFilter";
import { downloadFile } from "../../utils/downloadFile";
import { withQuery } from "../../utils/withQuery";
import LinkButton from "../../components/LinkButton";
import BatchConfirmModal from "./BatchConfirmModal";
import FilePreview from "./FilePreview/FilePreview";
import {
    archiveBatch,
    BATCH_STATUS,
    BATCH_TABS,
    getBatches,
    setBatchStatus,
    unarchiveBatch,
} from "./batchScreeningData";
import "../KycScreening/KycHistory/KycHistory.scss";
import "./BatchScreening.scss";

// Figma table width (1158): below it the table scrolls and Action stays pinned.
const TABLE_WIDTH = 1158;
// Columns of the upload template (assumption: Figma only says the template is
// downloadable from this page).
const TEMPLATE_HEADER = {
    ubo: "Company Name,Registration No.",
    name: "Name,ID Type,ID Number,Date of Birth,Nationality",
};

const byText = (key) => (a, b) => String(a[key]).localeCompare(String(b[key]));
const byNumber = (key) => (a, b) => a[key] - b[key];

const COLUMN_DEFS = {
    batchId: { label: "Batch ID", sorter: byText("batchId") },
    fileName: { label: "File Name", sorter: byText("fileName"), ellipsis: true },
    source: { label: "Source", sorter: byText("source") },
    totalHits: { label: "Total Hits", sorter: byNumber("totalHits") },
    totalRecords: { label: "Total Records", sorter: byNumber("totalRecords") },
    fileSize: { label: "File Size (Bytes)", sorter: byNumber("fileSize") },
    uploadedDate: { label: "Uploaded Date", sorter: byNumber("uploadedAt") },
    uploadedBy: { label: "Uploaded by", sorter: byText("uploadedBy") },
    status: {
        label: "Status",
        sorter: byText("status"),
        render: (status) => (
            <Tag className={`batch-status batch-status-${status.toLowerCase().replace(" ", "-")}`}>{status}</Tag>
        ),
    },
};

// Figma: 7 columns of 152/153px in the list, 8 of 133/134px in Archived (the
// first one also holds the 1px card border).
const VIEW_COLUMNS = {
    list: [
        ["batchId", 152],
        ["fileName", 153],
        ["totalHits", 152],
        ["fileSize", 153],
        ["uploadedDate", 152],
        ["uploadedBy", 153],
        ["status", 152],
    ],
    archived: [
        ["batchId", 133],
        ["fileName", 134],
        ["source", 133],
        ["totalRecords", 134],
        ["fileSize", 133],
        ["uploadedDate", 134],
        ["uploadedBy", 133],
        ["status", 133],
    ],
};

const TAB_KEYS = BATCH_TABS.map((item) => item.key);
// How long an ingested batch stays In Progress.
const INGEST_TIME = 4000;
const VIEWS = ["list", "archived"];

function pick(value, allowed) {
    return allowed.includes(value) ? value : allowed[0];
}

// Row icon button with an antd tooltip on top (devtest); with "to" it is a router link.
function ActionButton({ label, tip, children, to, ...props }) {
    const Component = to ? LinkButton : Button;
    return (
        <Tooltip title={tip}>
            <Component type="text" className="batch-action" aria-label={label} to={to} {...props}>
                {children}
            </Component>
        </Tooltip>
    );
}

export default function BatchScreening() {
    // "?tab=name" opens Name Screening, "?view=archived" the Archived list. The
    // page is keyed by its URL, so a new tab / view also clears search,
    // filters and paging.
    const [params, setParams] = useSearchParams();
    const tab = pick(params.get("tab"), TAB_KEYS);
    const view = pick(params.get("view"), VIEWS);
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
    const [hidden, setHidden] = useState({});
    const [confirm, setConfirm] = useState(null);
    const [preview, setPreview] = useState(null);
    // Bumped after archive / unarchive so the rows are read again.
    const [version, setVersion] = useState(0);
    const archived = view === "archived";
    // antd Spin over the table while the list "loads" (devtest).
    const loading = useLoading(`${tab}-${view}-${version}`);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const source = useMemo(() => getBatches(tab, view), [tab, view, version]);

    const filterGroups = useMemo(() => [
        { key: "status", label: "Status" },
        { key: "uploadedBy", label: "Uploaded by" },
    ].map((group) => ({
        ...group,
        options: [...new Set(source.map((row) => row[group.key]))].sort(),
    })).filter((group) => group.options.length > 1), [source]);

    const rows = useMemo(() => {
        const search = query.trim().toLowerCase();
        return applyFilter(source, hidden).filter((row) =>
            [row.batchId, row.fileName, row.uploadedDate, row.uploadedBy, row.status]
                .some((value) => value.toLowerCase().includes(search)));
    }, [source, query, hidden]);

    // Tab and view live in the URL, so Back from Upload returns to them.
    const show = (nextTab, nextView) => {
        const next = {};
        if (nextTab !== TAB_KEYS[0]) next.tab = nextTab;
        if (nextView !== VIEWS[0]) next.view = nextView;
        setParams(next, { replace: true });
    };

    const changeTab = (key) => show(key, view);
    const toggleArchived = () => show(tab, archived ? "list" : "archived");

    const downloadResult = (row) => {
        const lines = [
            "Batch ID,File Name,Total Records,Total Hits,Uploaded Date,Uploaded by",
            [row.batchId, row.fileName, row.totalRecords, row.totalHits, row.uploadedDate, row.uploadedBy].join(","),
        ];
        downloadFile(`${row.batchId}_result.csv`, lines.join("\n"));
    };

    // devtest "Ingest": starts screening a Pending file. With no server here,
    // the batch finishes after a few seconds.
    const ingest = (row) => {
        setBatchStatus(tab, row.key, BATCH_STATUS.inProgress);
        setVersion((value) => value + 1);
        message.success("Screening started.");
        setTimeout(() => {
            setBatchStatus(tab, row.key, BATCH_STATUS.completed);
            setVersion((value) => value + 1);
            message.success(`${row.fileName} screening completed.`);
        }, INGEST_TIME);
    };

    const renderAction = (_, row) => {
        if (archived) {
            return (
                <ActionButton label={`Unarchive ${row.fileName}`} tip="Unarchive" onClick={() => setConfirm({ action: "unarchive", row })}>
                    <RowArchiveIcon />
                </ActionButton>
            );
        }
        if (row.status === BATCH_STATUS.inProgress) {
            return <LoadingIcon className="batch-loading" role="img" aria-label="Screening in progress" />;
        }
        if (row.status === BATCH_STATUS.completed) {
            return (
                <>
                    <ActionButton label={`Download ${row.fileName} result`} tip="Download Result" onClick={() => downloadResult(row)}>
                        <FileDownloadIcon />
                    </ActionButton>
                    <ActionButton label={`Archive ${row.fileName}`} tip="Archive" onClick={() => setConfirm({ action: "archive", row })}>
                        <RowArchiveIcon />
                    </ActionButton>
                </>
            );
        }
        if (row.status === BATCH_STATUS.pending) {
            return (
                <ActionButton label={`Ingest ${row.fileName}`} tip="Ingest" onClick={() => ingest(row)}>
                    <FileScanIcon />
                </ActionButton>
            );
        }
        // Error: view the uploaded file.
        return (
            <ActionButton label={`View ${row.fileName}`} tip="View File" onClick={() => setPreview(row)}>
                <FileScanIcon />
            </ActionButton>
        );
    };

    const columns = [
        ...VIEW_COLUMNS[view].map(([key, width]) => ({
            key,
            dataIndex: key,
            width,
            title: COLUMN_DEFS[key].label,
            sorter: COLUMN_DEFS[key].sorter,
            ellipsis: COLUMN_DEFS[key].ellipsis,
            render: COLUMN_DEFS[key].render,
        })),
        {
            key: "action",
            title: "Action",
            width: 90,
            align: "center",
            fixed: "right",
            className: "kyc-history-action batch-action-cell",
            render: renderAction,
        },
    ];

    const answer = (yes) => {
        if (yes) {
            const { action, row } = confirm;
            if (action === "archive") archiveBatch(tab, row.key);
            else unarchiveBatch(tab, row.key);
            setVersion((value) => value + 1);
            // antd message at the top centre, like devtest's "Updated successfully.".
            message.success(action === "archive" ? "Archived successfully." : "Unarchived successfully.");
        }
        setConfirm(null);
    };

    return (
        <div className="batch-screening">
            <div className="kyc-segment" role="tablist" aria-label="Screening type">
                {BATCH_TABS.map((item) => {
                    const active = item.key === tab;
                    return (
                        <Button
                            key={item.key}
                            type="text"
                            role="tab"
                            aria-selected={active}
                            className={`kyc-segment-item batch-tab batch-tab-${item.key}${active ? " kyc-segment-item-active" : ""}`}
                            onClick={() => changeTab(item.key)}
                        >
                            {item.label}
                        </Button>
                    );
                })}
            </div>

            <div className="kyc-history-actions batch-toolbar">
                <Input
                    className="kyc-history-search"
                    placeholder="Search"
                    aria-label="Search batches"
                    prefix={<SearchIcon />}
                    allowClear
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setPage(1);
                    }}
                />
                <FilterPopover
                    label="Filter batches"
                    groups={filterGroups}
                    hidden={hidden}
                    onChange={(value) => {
                        setHidden(value);
                        setPage(1);
                    }}
                />
                {/* Figma "Batch Screening > Archived": the icon turns red on a pink pill. */}
                {/* Tooltips on top, with devtest's wording. */}
                <Tooltip title={archived ? "Hide Archived" : "Show Archived"}>
                    <Button
                        type="text"
                        className={`kyc-history-filter batch-tool${archived ? " batch-tool-active" : ""}`}
                        aria-label={archived ? "Back to batch list" : "Show archived batches"}
                        aria-pressed={archived}
                        onClick={toggleArchived}
                    >
                        <BatchArchiveToolIcon />
                    </Button>
                </Tooltip>
                <Tooltip title="Download Template">
                    <Button
                        type="text"
                        className="kyc-history-filter batch-tool"
                        aria-label="Download template"
                        onClick={() => downloadFile(`batch_${tab}_screening_template.csv`, `${TEMPLATE_HEADER[tab]}\n`)}
                    >
                        <TemplateDocumentIcon />
                    </Button>
                </Tooltip>
                <LinkButton type="text" className="batch-upload-button" to={withQuery(BATCH_UPLOAD_PATH, { tab })}>
                    <BatchUploadIcon />
                    <span>Upload</span>
                </LinkButton>
            </div>

            <Table
                className="kyc-history-table batch-table"
                loading={loading}
                columns={columns}
                dataSource={rows}
                tableLayout="fixed"
                scroll={{ x: TABLE_WIDTH }}
                pagination={{ current: page, pageSize, position: ["none"] }}
                onChange={(_, __, ___, extra) => {
                    if (extra.action === "sort") setPage(1);
                }}
            />

            <div className="kyc-history-pagination">
                <Pagination
                    current={page}
                    pageSize={pageSize}
                    total={rows.length}
                    showLessItems
                    showSizeChanger={false}
                    onChange={setPage}
                />
                <Select
                    className="kyc-page-size"
                    popupClassName="kyc-page-size-dropdown"
                    value={pageSize}
                    aria-label="Rows per page"
                    options={PAGE_SIZE_OPTIONS.map((size) => ({ value: size, label: `${size} / page` }))}
                    onChange={(size) => {
                        setPageSize(size);
                        setPage(1);
                    }}
                />
            </div>

            <FilePreview tab={tab} row={preview} onClose={() => setPreview(null)} />

            <BatchConfirmModal
                action={confirm?.action}
                fileName={confirm?.row.fileName}
                onNo={() => answer(false)}
                onYes={() => answer(true)}
            />
        </div>
    );
}
