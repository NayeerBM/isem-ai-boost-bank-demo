import { useMemo, useState } from "react";
import { Button, Input, message, Tag, Tooltip } from "antd";
import DataTable from "../../components/DataTable/DataTable";
import { FileSyncOutlined } from "@ant-design/icons";
import { useSearchParams } from "react-router-dom";
import {
    BatchArchiveToolIcon,
    BatchUploadIcon,
    DatabaseImportIcon,
    FileDownloadIcon,
    RowArchiveIcon,
    SearchIcon,
    TemplateDocumentIcon,
} from "../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../components/ActionButton";
import FilterModal from "../../components/FilterModal/FilterModal";
import LinkButton from "../../components/LinkButton";
import TablePager from "../../components/TablePager";
import useLoading from "../../hooks/useLoading";
import { INTERNAL_UPLOAD_ADD_PATH } from "../../routePaths";
import { downloadFile } from "../../utils/downloadFile";
import { filterRows } from "../../utils/filterRows";
import { PAGE_SIZES } from "../../utils/pageSizes";
import BatchConfirmModal from "../BatchScreening/BatchConfirmModal";
import IngestFile from "./IngestFile/IngestFile";
import {
    archiveUpload,
    getUploads,
    setUploadStatus,
    unarchiveUpload,
    UPLOAD_STATUS,
} from "./internalUploadData";
import "../KycScreening/KycHistory/KycHistory.scss";
import "../BatchScreening/BatchScreening.scss";

const TABLE_WIDTH = 1158;
const INGEST_TIME = 4000;
const TEMPLATE_HEADER = "ADD_DEL_MODE,Entity Type,Name,Date of Birth,ID Reference,Country";

const byText = (key) => (a, b) => String(a[key]).localeCompare(String(b[key]));
const byNumber = (key) => (a, b) => a[key] - b[key];

const COLUMNS = [
    { key: "batchId", title: "Batch ID", width: 133, sorter: byText("batchId") },
    { key: "source", title: "Source", width: 133, sorter: byText("source"), ellipsis: true },
    { key: "fileName", title: "File Name", width: 134, sorter: byText("fileName"), ellipsis: true },
    { key: "totalRecords", title: "Total Records", width: 134, sorter: byNumber("totalRecords"), type: "Number" },
    { key: "fileSize", title: "File Size (Bytes)", width: 133, sorter: byNumber("fileSize"), type: "Number" },
    { key: "uploadedDate", title: "Uploaded Date", width: 134, sorter: byNumber("uploadedAt"), type: "Date" },
    { key: "uploadedBy", title: "Uploaded by", width: 133, sorter: byText("uploadedBy"), ellipsis: true },
    { key: "status", title: "Status", width: 133, sorter: byText("status") },
];
const FILTER_COLUMNS = COLUMNS.map(({ key, title, type }) => ({ key, label: title, type }));

const renderStatus = (status) => (
    <Tag className={`batch-status batch-status-${status.toLowerCase().replace(" ", "-")}`}>{status}</Tag>
);

const toCsv = (rows) => [
    COLUMNS.map((column) => column.title).join(","),
    ...rows.map((row) => COLUMNS.map((column) => row[column.key]).join(",")),
].join("\n");

export default function InternalUpload() {
    const [params, setParams] = useSearchParams();
    const archived = params.get("view") === "archived";
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState([]);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [confirm, setConfirm] = useState(null);
    const [ingestRows, setIngestRows] = useState([]);
    const [version, setVersion] = useState(0);
    const loading = useLoading(`${archived}-${version}`);
    const refresh = () => setVersion((value) => value + 1);

    const source = getUploads(archived ? "archived" : "list");
    const rows = useMemo(() => {
        const search = query.trim().toLowerCase();
        return filterRows(source, filters, FILTER_COLUMNS).filter((row) =>
            COLUMNS.some(({ key }) => String(row[key]).toLowerCase().includes(search)));
    }, [source, query, filters]);

    const toggleArchived = () => {
        setQuery("");
        setFilters([]);
        setPage(1);
        setParams(archived ? {} : { view: "archived" }, { replace: true });
    };

    const openImport = () => {
        const pending = source.filter((row) => row.status === UPLOAD_STATUS.pending);
        if (pending.length) setIngestRows(pending);
        else message.warning("No pending file to ingest.");
    };

    const startIngest = () => {
        const keys = ingestRows.map((row) => row.key);
        keys.forEach((key) => setUploadStatus(key, UPLOAD_STATUS.inProgress));
        refresh();
        message.success("Started ingestion process");
        setTimeout(() => {
            keys.forEach((key) => setUploadStatus(key, UPLOAD_STATUS.completed));
            refresh();
        }, INGEST_TIME);
    };

    const answer = (yes) => {
        if (yes) {
            const { action, row } = confirm;
            if (action === "archive") archiveUpload(row.key);
            else unarchiveUpload(row.key);
            refresh();
            message.success(`${action === "archive" ? "Archived" : "Unarchived"} successfully.`);
        }
        setConfirm(null);
    };

    const renderAction = (_, row) => {
        if (archived) {
            return (
                <ActionButton label={`Unarchive ${row.fileName}`} tip="Unarchive" onClick={() => setConfirm({ action: "unarchive", row })}>
                    <RowArchiveIcon />
                </ActionButton>
            );
        }
        if (row.status === UPLOAD_STATUS.pending) {
            return (
                <ActionButton label={`Ingest ${row.fileName}`} tip="Ingest" onClick={() => setIngestRows([row])}>
                    <FileSyncOutlined />
                </ActionButton>
            );
        }
        return (
            <>
                <ActionButton
                    label={`Download ${row.fileName}`}
                    tip="Download"
                    onClick={() => downloadFile(`${row.batchId}_result.csv`, toCsv([row]))}
                >
                    <FileDownloadIcon />
                </ActionButton>
                {row.status === UPLOAD_STATUS.completed && (
                    <ActionButton label={`Archive ${row.fileName}`} tip="Archive" onClick={() => setConfirm({ action: "archive", row })}>
                        <RowArchiveIcon />
                    </ActionButton>
                )}
            </>
        );
    };

    const columns = [
        ...COLUMNS.map((column) => ({
            key: column.key,
            dataIndex: column.key,
            title: column.title,
            width: column.width,
            sorter: column.sorter,
            ellipsis: column.ellipsis,
            render: column.key === "status" ? renderStatus : undefined,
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

    return (
        <div className="internal-upload">
            <div className="kyc-history-actions batch-toolbar">
                <Input
                    className="kyc-history-search"
                    placeholder="Search"
                    aria-label="Search uploads"
                    prefix={<SearchIcon />}
                    allowClear
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setPage(1);
                    }}
                />
                <FilterModal
                    label="Filter uploads"
                    columns={FILTER_COLUMNS}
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
                        aria-label={archived ? "Hide archived uploads" : "Show archived uploads"}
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
                        onClick={() => downloadFile("internal_upload_template.csv", `${TEMPLATE_HEADER}\n`)}
                    >
                        <TemplateDocumentIcon />
                    </Button>
                </Tooltip>
                <Tooltip title="Database Import">
                    <span className="internal-import">
                        <Button
                            type="text"
                            className="kyc-history-filter batch-tool"
                            aria-label="Import pending files to the database"
                            disabled={archived}
                            onClick={openImport}
                        >
                            <DatabaseImportIcon />
                        </Button>
                    </span>
                </Tooltip>
                <LinkButton type="text" className="batch-upload-button" to={INTERNAL_UPLOAD_ADD_PATH}>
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

            <IngestFile
                key={ingestRows.map((row) => row.key).join()}
                open={ingestRows.length > 0}
                onDone={startIngest}
                onClose={() => setIngestRows([])}
            />

            <BatchConfirmModal
                action={confirm?.action}
                fileName={confirm?.row.fileName}
                onNo={() => answer(false)}
                onYes={() => answer(true)}
            />
        </div>
    );
}
