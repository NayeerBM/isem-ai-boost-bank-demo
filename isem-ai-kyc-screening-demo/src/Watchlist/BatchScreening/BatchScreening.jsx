import { useMemo, useState } from "react";
import { Button, Input, message, Tag, Tooltip } from "antd";
import DataTable from "../../components/DataTable/DataTable";
import { FileSyncOutlined, LoadingOutlined } from "@ant-design/icons";
import { useSearchParams } from "react-router-dom";
import useLoading from "../../hooks/useLoading";
import {
    BatchArchiveToolIcon,
    BatchUploadIcon,
    FileDownloadIcon,
    FileScanIcon,
    RowArchiveIcon,
    SearchIcon,
    TemplateDocumentIcon,
} from "../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../components/ActionButton";
import TablePager from "../../components/TablePager";
import { PAGE_SIZES } from "../../utils/pageSizes";
import FilterModal from "../../components/FilterModal/FilterModal";
import { BATCH_UPLOAD_PATH } from "../../routePaths";
import { filterRows } from "../../utils/filterRows";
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
import SegmentTabs from "../../components/SegmentTabs";
import "./BatchScreening.scss";

const TABLE_WIDTH = 1158;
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
    totalHits: { label: "Total Hits", type: "Number", sorter: byNumber("totalHits") },
    totalRecords: { label: "Total Records", type: "Number", sorter: byNumber("totalRecords") },
    fileSize: { label: "File Size (Bytes)", type: "Number", sorter: byNumber("fileSize") },
    uploadedDate: { label: "Uploaded Date", type: "Date", sorter: byNumber("uploadedAt") },
    uploadedBy: { label: "Uploaded by", sorter: byText("uploadedBy") },
    status: {
        label: "Status",
        sorter: byText("status"),
        render: (status) => (
            <Tag className={`batch-status batch-status-${status.toLowerCase().replace(" ", "-")}`}>{status}</Tag>
        ),
    },
};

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

const FILTER_COLUMNS = Object.entries(COLUMN_DEFS).map(([key, { label, type }]) => ({ key, label, type }));

const TAB_KEYS = BATCH_TABS.map((item) => item.key);
const INGEST_TIME = 4000;
const VIEWS = ["list", "archived"];

function pick(value, allowed) {
    return allowed.includes(value) ? value : allowed[0];
}

export default function BatchScreening() {
    const [params, setParams] = useSearchParams();
    const tab = pick(params.get("tab"), TAB_KEYS);
    const view = pick(params.get("view"), VIEWS);
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [filters, setFilters] = useState([]);
    const [confirm, setConfirm] = useState(null);
    const [preview, setPreview] = useState(null);
    const [version, setVersion] = useState(0);
    const archived = view === "archived";
    const loading = useLoading(`${tab}-${view}-${version}`);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const source = useMemo(() => getBatches(tab, view), [tab, view, version]);

    const filterColumns = VIEW_COLUMNS[view].map(([key]) => ({ key, label: COLUMN_DEFS[key].label, type: COLUMN_DEFS[key].type }));

    const rows = useMemo(() => {
        const search = query.trim().toLowerCase();
        return filterRows(source, filters, FILTER_COLUMNS).filter((row) =>
            [row.batchId, row.fileName, row.uploadedDate, row.uploadedBy, row.status]
                .some((value) => value.toLowerCase().includes(search)));
    }, [source, query, filters]);

    const show = (nextTab, nextView) => {
        setQuery("");
        setFilters([]);
        setPage(1);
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
            return <LoadingOutlined className="batch-loading" spin aria-label="Screening in progress" />;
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
                    <FileSyncOutlined />
                </ActionButton>
            );
        }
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
            message.success(action === "archive" ? "Archived successfully." : "Unarchived successfully.");
        }
        setConfirm(null);
    };

    return (
        <div className="batch-screening">
            <SegmentTabs
                label="Screening type"
                items={BATCH_TABS.map((item) => ({ ...item, className: `batch-tab-${item.key}` }))}
                value={tab}
                onChange={changeTab}
            />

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
                <FilterModal
                    label="Filter batches"
                    columns={filterColumns}
                    value={filters}
                    onChange={(value) => {
                        setFilters(value);
                        setPage(1);
                    }}
                />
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

            <DataTable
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

            <TablePager page={page} pageSize={pageSize} total={rows.length} onPage={setPage} onPageSize={setPageSize} />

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
