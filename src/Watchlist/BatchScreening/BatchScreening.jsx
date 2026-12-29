import { useState } from "react";
import { message } from "antd";
import { FileSyncOutlined, LoadingOutlined } from "@ant-design/icons";
import { useSearchParams } from "react-router-dom";
import StatusTag from "../../components/StatusTag/StatusTag";
import ToolButton from "../../components/ToolButton/ToolButton";
import DataTable from "../../components/DataTable/DataTable";
import SearchInput from "../../components/SearchInput/SearchInput";
import ActionButton from "../../components/ActionButton/ActionButton";
import TablePager from "../../components/TablePager/TablePager";
import FilterModal from "../../components/FilterModal/FilterModal";
import LinkButton from "../../components/LinkButton/LinkButton";
import SegmentTabs from "../../components/SegmentTabs/SegmentTabs";
import BatchConfirmModal from "./BatchConfirmModal";
import FilePreview from "./FilePreview/FilePreview";
import useLoading from "../../hooks/useLoading";
import useTable from "../../hooks/useTable";
import {
    BatchArchiveToolIcon,
    BatchUploadIcon,
    FileDownloadIcon,
    FileScanIcon,
    RowArchiveIcon,
    TemplateDocumentIcon,
} from "../../assets/icons/SVGLogo";
import { BATCH_UPLOAD_PATH } from "../../routePaths";
import { downloadFile } from "../../utils/downloadFile";
import { actionColumn, column, toFilterColumns } from "../../utils/tableColumns";
import { withQuery } from "../../utils/withQuery";
import {
    archiveBatch,
    BATCH_STATUS,
    BATCH_TABS,
    getBatches,
    setBatchStatus,
    unarchiveBatch,
} from "./batchScreeningData";
import "./BatchScreening.scss";

const TEMPLATE_HEADER = {
    ubo: "Company Name,Registration No.",
    name: "Name,ID Type,ID Number,Date of Birth,Nationality",
};

const STATUS_COLUMN = { render: (status) => <StatusTag status={status} /> };

const VIEW_COLUMNS = {
    list: [
        column("batchId", "Batch ID", 152),
        column("fileName", "File Name", 153),
        column("totalHits", "Total Hits", 152, { type: "Number" }),
        column("fileSize", "File Size (Bytes)", 153, { type: "Number" }),
        column("uploadedDate", "Uploaded Date", 152, { type: "Date" }),
        column("uploadedBy", "Uploaded by", 153),
        column("status", "Status", 152, STATUS_COLUMN),
    ],
    archived: [
        column("batchId", "Batch ID", 133),
        column("fileName", "File Name", 134),
        column("source", "Source", 133),
        column("totalRecords", "Total Records", 134, { type: "Number" }),
        column("fileSize", "File Size (Bytes)", 133, { type: "Number" }),
        column("uploadedDate", "Uploaded Date", 134, { type: "Date" }),
        column("uploadedBy", "Uploaded by", 133),
        column("status", "Status", 133, STATUS_COLUMN),
    ],
};

const TAB_KEYS = BATCH_TABS.map((item) => item.key);
const SEARCH_KEYS = ["batchId", "fileName", "uploadedDate", "uploadedBy", "status"];
const INGEST_TIME = 4000;
const VIEWS = ["list", "archived"];

function pick(value, allowed) {
    return allowed.includes(value) ? value : allowed[0];
}

export default function BatchScreening() {
    const [params, setParams] = useSearchParams();
    const tab = pick(params.get("tab"), TAB_KEYS);
    const view = pick(params.get("view"), VIEWS);
    const [confirm, setConfirm] = useState(null);
    const [preview, setPreview] = useState(null);
    const [version, setVersion] = useState(0);
    const archived = view === "archived";
    const loading = useLoading(`${tab}-${view}-${version}`);

    const { reset, searchProps, filterProps, tableProps, pagerProps } = useTable(
        getBatches(tab, view),
        toFilterColumns(VIEW_COLUMNS[view]),
        SEARCH_KEYS,
    );

    const show = (nextTab, nextView) => {
        reset();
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

            <div className="table-toolbar batch-toolbar">
                <SearchInput aria-label="Search batches" {...searchProps} />
                <FilterModal label="Filter batches" {...filterProps} />
                <ToolButton
                    label={archived ? "Back to batch list" : "Show archived batches"}
                    tip={archived ? "Hide Archived" : "Show Archived"}
                    active={archived}
                    aria-pressed={archived}
                    onClick={toggleArchived}
                >
                    <BatchArchiveToolIcon />
                </ToolButton>
                <ToolButton
                    label="Download template"
                    tip="Download Template"
                    onClick={() => downloadFile(`batch_${tab}_screening_template.csv`, `${TEMPLATE_HEADER[tab]}\n`)}
                >
                    <TemplateDocumentIcon />
                </ToolButton>
                <LinkButton className="batch-upload-button" to={withQuery(BATCH_UPLOAD_PATH, { tab })}>
                    <BatchUploadIcon />
                    <span>Upload</span>
                </LinkButton>
            </div>

            <DataTable
                className="app-table batch-table"
                loading={loading}
                columns={[...VIEW_COLUMNS[view], actionColumn(renderAction)]}
                {...tableProps}
            />

            <TablePager {...pagerProps} />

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
