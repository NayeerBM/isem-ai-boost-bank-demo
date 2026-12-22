import { useState } from "react";
import { Button, message, Tag, Tooltip } from "antd";
import DataTable from "../../components/DataTable/DataTable";
import SearchInput from "../../components/SearchInput";
import { FileSyncOutlined } from "@ant-design/icons";
import { useSearchParams } from "react-router-dom";
import {
    BatchArchiveToolIcon,
    BatchUploadIcon,
    DatabaseImportIcon,
    FileDownloadIcon,
    RowArchiveIcon,
    TemplateDocumentIcon,
} from "../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../components/ActionButton";
import FilterModal from "../../components/FilterModal/FilterModal";
import LinkButton from "../../components/LinkButton";
import TablePager from "../../components/TablePager";
import useLoading from "../../hooks/useLoading";
import useTable from "../../hooks/useTable";
import { INTERNAL_UPLOAD_ADD_PATH } from "../../routePaths";
import { downloadFile } from "../../utils/downloadFile";
import { actionColumn, column, toFilterColumns } from "../../utils/tableColumns";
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

const INGEST_TIME = 4000;
const TEMPLATE_HEADER = "ADD_DEL_MODE,Entity Type,Name,Date of Birth,ID Reference,Country";

const COLUMNS = [
    column("batchId", "Batch ID", 133),
    column("source", "Source", 133),
    column("fileName", "File Name", 134),
    column("totalRecords", "Total Records", 134, { type: "Number" }),
    column("fileSize", "File Size (Bytes)", 133, { type: "Number" }),
    column("uploadedDate", "Uploaded Date", 134, { type: "Date" }),
    column("uploadedBy", "Uploaded by", 133),
    column("status", "Status", 133, {
        render: (status) => (
            <Tag className={`batch-status batch-status-${status.toLowerCase().replace(" ", "-")}`}>{status}</Tag>
        ),
    }),
];
const FILTER_COLUMNS = toFilterColumns(COLUMNS);

const toCsv = (rows) => [
    COLUMNS.map(({ title }) => title).join(","),
    ...rows.map((row) => COLUMNS.map(({ key }) => row[key]).join(",")),
].join("\n");

export default function InternalUpload() {
    const [params, setParams] = useSearchParams();
    const archived = params.get("view") === "archived";
    const [confirm, setConfirm] = useState(null);
    const [ingestRows, setIngestRows] = useState([]);
    const [version, setVersion] = useState(0);
    const loading = useLoading(`${archived}-${version}`);
    const refresh = () => setVersion((value) => value + 1);

    const source = getUploads(archived ? "archived" : "list");
    const { reset, searchProps, filterProps, tableProps, pagerProps } = useTable(source, FILTER_COLUMNS);

    const toggleArchived = () => {
        reset();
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

    return (
        <div className="internal-upload">
            <div className="kyc-history-actions batch-toolbar">
                <SearchInput aria-label="Search uploads" {...searchProps} />
                <FilterModal label="Filter uploads" {...filterProps} />
                <Tooltip title={archived ? "Hide Archived" : "Show Archived"}>
                    <Button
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
                            className="kyc-history-filter batch-tool"
                            aria-label="Import pending files to the database"
                            disabled={archived}
                            onClick={openImport}
                        >
                            <DatabaseImportIcon />
                        </Button>
                    </span>
                </Tooltip>
                <LinkButton className="batch-upload-button" to={INTERNAL_UPLOAD_ADD_PATH}>
                    <BatchUploadIcon />
                    <span>Upload</span>
                </LinkButton>
            </div>

            <DataTable
                className="kyc-history-table batch-table"
                loading={loading}
                columns={[...COLUMNS, actionColumn(renderAction)]}
                {...tableProps}
            />

            <TablePager {...pagerProps} />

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
