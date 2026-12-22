import { useState } from "react";
import { Button, Checkbox, Drawer, message, Tooltip } from "antd";
import DataTable from "../../components/DataTable/DataTable";
import SearchInput from "../../components/SearchInput";
import { useSearchParams } from "react-router-dom";
import {
    ClosedCaseIcon,
    ColumnsIcon,
    EddFormIcon,
    ExportIcon,
    ModalCloseIcon,
    RowEditIcon,
} from "../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../components/ActionButton";
import FilterModal from "../../components/FilterModal/FilterModal";
import SegmentTabs from "../../components/SegmentTabs";
import StackedTitle from "../../components/StackedTitle";
import TablePager from "../../components/TablePager";
import useLoading from "../../hooks/useLoading";
import useTable from "../../hooks/useTable";
import { CASE_DETAIL_PATH } from "../../routePaths";
import { downloadFile } from "../../utils/downloadFile";
import { actionColumn, column, stackedColumn, toFilterColumns } from "../../utils/tableColumns";
import { withQuery } from "../../utils/withQuery";
import { CASE_TABS, CURRENT_USER, getCases } from "./caseWorkflowData";
import "../KycScreening/KycHistory/KycHistory.scss";
import "../BatchScreening/BatchScreening.scss";
import "./CaseWorkflow.scss";

const COLUMNS = [
    column("masterCaseId", "Master Case ID", 153),
    stackedColumn("caseId", "createdDate", "Case ID", "Created Date", 152),
    {
        ...stackedColumn("masterNo", "clientNo", "Master No.", "Client No.", 153),
        render: (masterNo, row) => (
            <span className="case-master">
                <StackedTitle top={masterNo} bottom={row.clientNo} />
                {row.edd && (
                    <Tooltip title="EDD Form">
                        <span className="case-edd-icon"><EddFormIcon /></span>
                    </Tooltip>
                )}
            </span>
        ),
    },
    column("name", "Full Name", 152),
    stackedColumn("status", "subStatus", "Case Status", "Sub Status", 153),
    column("osDays", "OS Days", 152, { type: "Number" }),
    stackedColumn("assignee", "level", "Assignee", "Case Level", 153),
];
const FILTER_COLUMNS = [
    ...toFilterColumns(COLUMNS),
    { key: "createdDate", label: "Created Date", type: "Date" },
    { key: "clientNo", label: "Client No." },
    { key: "subStatus", label: "Sub Status" },
];
const ALL_KEYS = COLUMNS.map(({ key }) => key);
const FIXED_KEY = "caseId";
const EXPORT_KEYS = ["masterCaseId", "caseId", "createdDate", "masterNo", "clientNo", "name", "status", "subStatus", "osDays", "assignee", "level"];

export default function CaseWorkflow() {
    const [params, setParams] = useSearchParams();
    const tab = params.get("tab") === "all" ? "all" : "my";
    const [closed, setClosed] = useState(false);
    const [shown, setShown] = useState(ALL_KEYS);
    const [columnsOpen, setColumnsOpen] = useState(false);
    const loading = useLoading(`${tab}-${closed}`);
    const source = getCases().filter((row) =>
        (tab === "all" || row.assignee === CURRENT_USER) && (row.status === "Closed") === closed);
    const { rows, reset, searchProps, filterProps, tableProps, pagerProps } = useTable(source, FILTER_COLUMNS, EXPORT_KEYS);

    const changeTab = (key) => {
        reset();
        setParams(key === "all" ? { tab: "all" } : {}, { replace: true });
    };

    const exportRows = () => {
        const lines = [EXPORT_KEYS, ...rows.map((row) => EXPORT_KEYS.map((key) => row[key]))];
        downloadFile("case_workflow.csv", lines.map((line) => line.join(",")).join("\n"));
        message.success("Exported successfully.");
    };

    const columns = [
        ...COLUMNS.filter(({ key }) => shown.includes(key)),
        actionColumn((_, row) => (
            <ActionButton label={`Edit ${row.caseId}`} tip="Edit" to={withQuery(CASE_DETAIL_PATH, { caseId: row.caseId })}>
                <RowEditIcon />
            </ActionButton>
        )),
    ];

    return (
        <div className="case-workflow">
            <SegmentTabs label="Cases" items={CASE_TABS} value={tab} onChange={changeTab} />

            <div className="kyc-history-actions batch-toolbar">
                <SearchInput aria-label="Search cases" {...searchProps} />
                <FilterModal label="Filter cases" {...filterProps} />
                <Tooltip title="Show/Hide Columns">
                    <Button
                        className={`kyc-history-filter batch-tool${shown.length < COLUMNS.length ? " batch-tool-active" : ""}`}
                        aria-label="Show or hide columns"
                        onClick={() => setColumnsOpen(true)}
                    >
                        <ColumnsIcon />
                    </Button>
                </Tooltip>
                <Tooltip title={closed ? "Hide Closed" : "Show Closed"}>
                    <Button
                        className={`kyc-history-filter batch-tool${closed ? " batch-tool-active" : ""}`}
                        aria-label={closed ? "Hide closed cases" : "Show closed cases"}
                        aria-pressed={closed}
                        onClick={() => {
                            setClosed(!closed);
                            pagerProps.onPage(1);
                        }}
                    >
                        <ClosedCaseIcon />
                    </Button>
                </Tooltip>
                <Tooltip title="Export">
                    <Button className="kyc-history-filter batch-tool" aria-label="Export cases" onClick={exportRows}><ExportIcon /></Button>
                </Tooltip>
            </div>

            <DataTable
                className="kyc-history-table batch-table case-table"
                loading={loading}
                columns={columns}
                {...tableProps}
            />
            <TablePager {...pagerProps} />

            <Drawer
                className="case-columns"
                title="Show/Hide Columns"
                width={378}
                open={columnsOpen}
                closeIcon={<ModalCloseIcon />}
                onClose={() => setColumnsOpen(false)}
            >
                <Checkbox
                    checked={shown.length === COLUMNS.length}
                    indeterminate={shown.length < COLUMNS.length}
                    onChange={(event) => setShown(event.target.checked ? ALL_KEYS : [FIXED_KEY])}
                >
                    Select All
                </Checkbox>
                <Checkbox.Group
                    options={toFilterColumns(COLUMNS).map(({ key, label }) => ({ value: key, label, disabled: key === FIXED_KEY }))}
                    value={shown}
                    onChange={setShown}
                />
            </Drawer>
        </div>
    );
}
