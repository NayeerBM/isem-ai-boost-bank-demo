import { useMemo, useState } from "react";
import { Button, Modal, Result, Select } from "antd";
import DataTable from "../../../components/DataTable/DataTable";
import SearchInput from "../../../components/SearchInput";
import { ModalCloseIcon, UploadDoneIcon, ViewIcon } from "../../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../../components/ActionButton";
import TablePager from "../../../components/TablePager";
import { PAGE_SIZES } from "../../../utils/pageSizes";
import ViewComparison from "./ViewComparison";
import { DECISIONS, getDuplicates } from "./duplicateData";
import "../../KycScreening/UboMatchSelection/UboConfirmModal.scss";
import "../../BatchScreening/BatchConfirmModal.scss";
import "../../BatchScreening/BatchScreening.scss";
import "./IngestFile.scss";

const byText = (key) => (a, b) => a[key].localeCompare(b[key]);
const SEARCH_KEYS = ["existingUid", "existingName", "newUid", "newName"];

const ROUND_CLOSE = <ModalCloseIcon />;

function ReviewTable({ rows, setRows, onBack, onConfirm }) {
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [selected, setSelected] = useState([]);
    const [compared, setCompared] = useState(null);

    const shown = useMemo(() => {
        const text = query.trim().toLowerCase();
        return rows.filter((row) => SEARCH_KEYS.some((key) => row[key].toLowerCase().includes(text)));
    }, [rows, query]);

    const decide = (keys, decision) => setRows((list) =>
        list.map((row) => (keys.includes(row.key) ? { ...row, decision } : row)));

    const columns = [
        { key: "existingUid", dataIndex: "existingUid", title: "Existing UID", width: 162, sorter: byText("existingUid") },
        { key: "existingName", dataIndex: "existingName", title: "Existing Name", width: 165, sorter: byText("existingName"), ellipsis: true },
        { key: "newUid", dataIndex: "newUid", title: "New UID", width: 161, sorter: byText("newUid") },
        { key: "newName", dataIndex: "newName", title: "New Name", width: 162, sorter: byText("newName"), ellipsis: true },
        {
            key: "view",
            title: "View",
            width: 90,
            align: "center",
            className: "ingest-view-cell",
            render: (_, row) => (
                <ActionButton label={`Compare ${row.existingUid}`} tip="View Comparison" onClick={() => setCompared(row)}>
                    <ViewIcon />
                </ActionButton>
            ),
        },
        {
            key: "decision",
            dataIndex: "decision",
            title: "Action",
            width: 180,
            align: "center",
            render: (decision, row) => (
                <Select
                    className="ingest-decision"
                    aria-label={`Action for ${row.existingUid}`}
                    options={DECISIONS.map((value) => ({ value, label: value }))}
                    value={decision}
                    onChange={(value) => decide([row.key], value)}
                />
            ),
        },
    ];

    return (
        <>
            <div className="ingest-toolbar">
                {selected.length > 0 && (
                    <div className="ingest-bulk">
                        <span className="ingest-bulk-count">{selected.length}</span>
                        <span>Selected</span>
                        <div className="ingest-bulk-actions">
                            {DECISIONS.map((decision) => (
                                <Button key={decision} type="text" onClick={() => decide(selected, decision)}>{decision}</Button>
                            ))}
                        </div>
                        <Button type="text" className="ingest-bulk-clear" aria-label="Clear selection" onClick={() => setSelected([])}>
                            {ROUND_CLOSE}
                        </Button>
                    </div>
                )}
                <SearchInput
                    aria-label="Search duplicates"
                    value={query}
                    onSearch={(text) => {
                        setQuery(text);
                        setPage(1);
                    }}
                />
            </div>
            <DataTable
                className="kyc-history-table batch-table ingest-table"
                columns={columns}
                dataSource={shown}
                tableLayout="fixed"
                scroll={{ y: 330 }}
                rowSelection={{ selectedRowKeys: selected, onChange: setSelected, columnWidth: 50 }}
                pagination={{ current: page, pageSize, position: ["none"] }}
                onChange={(_, __, ___, extra) => {
                    if (extra.action === "sort") setPage(1);
                }}
            />
            <TablePager page={page} pageSize={pageSize} total={shown.length} onPage={setPage} onPageSize={setPageSize} />
            <div className="ingest-buttons">
                <Button className="kyc-secondary-button" onClick={onBack}>Back</Button>
                <Button type="primary" className="kyc-primary-button" onClick={onConfirm}>Confirm</Button>
            </div>
            <ViewComparison row={compared} onClose={() => setCompared(null)} />
        </>
    );
}

export default function IngestFile({ open, onDone, onClose }) {
    const [step, setStep] = useState("ask");
    const [rows, setRows] = useState(getDuplicates);

    const finish = () => setStep("done");
    const leave = () => {
        if (step === "done") onDone();
        onClose();
    };

    return (
        <>
            <Modal
                open={open && step === "ask"}
                title="Ingest File"
                width={500}
                centered
                closable={false}
                footer={null}
                onCancel={onClose}
                wrapClassName="ubo-confirm-modal batch-confirm-modal"
            >
                <p className="ubo-confirm-modal-text batch-confirm-modal-text ingest-question">
                    Duplicates detected. Skip to ignore duplicates and process new records only.
                </p>
                <div className="ubo-confirm-modal-buttons ingest-question-buttons">
                    <Button
                        className="kyc-secondary-button"
                        onClick={() => {
                            setRows((list) => list.map((row) => ({ ...row, decision: "Skip" })));
                            finish();
                        }}
                    >
                        Skip All
                    </Button>
                    <Button type="primary" className="kyc-primary-button" onClick={() => setStep("review")}>Review</Button>
                </div>
            </Modal>

            <Modal
                open={open && step === "review"}
                title="Ingest File"
                width={1010}
                centered
                footer={null}
                closeIcon={ROUND_CLOSE}
                onCancel={onClose}
                className="ingest-modal"
            >
                <ReviewTable rows={rows} setRows={setRows} onBack={() => setStep("ask")} onConfirm={finish} />
            </Modal>

            <Modal
                open={open && step === "done"}
                title="Ingest File"
                width={670}
                centered
                footer={null}
                closeIcon={ROUND_CLOSE}
                onCancel={leave}
                className="ingest-modal ingest-modal-done"
            >
                <Result
                    icon={<UploadDoneIcon />}
                    title="All Done!"
                    subTitle={(
                        <span className="ingest-summary">
                            {DECISIONS.map((decision) => (
                                <span key={decision}>
                                    {`${decision}: ${rows.filter((row) => row.decision === decision).length} record(s)`}
                                </span>
                            ))}
                        </span>
                    )}
                    extra={<Button type="primary" className="kyc-primary-button" onClick={leave}>Done</Button>}
                />
            </Modal>
        </>
    );
}
