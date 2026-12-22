import { useMemo, useState } from "react";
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
import { CASE_DETAIL_PATH } from "../../routePaths";
import { downloadFile } from "../../utils/downloadFile";
import { filterRows } from "../../utils/filterRows";
import { PAGE_SIZES } from "../../utils/pageSizes";
import { withQuery } from "../../utils/withQuery";
import { CASE_TABS, CURRENT_USER, getCases } from "./caseWorkflowData";
import "../KycScreening/KycHistory/KycHistory.scss";
import "../BatchScreening/BatchScreening.scss";
import "./CaseWorkflow.scss";

const byText = (key) => (a, b) => String(a[key]).localeCompare(String(b[key]), undefined, { numeric: true });
const stacked = (top, small) => (_, row) => <StackedTitle top={row[top]} bottom={row[small]} />;

const COLUMNS = [
    { key: "masterCaseId", dataIndex: "masterCaseId", title: "Master Case ID", width: 153, sorter: byText("masterCaseId") },
    {
        key: "caseId",
        title: <StackedTitle top="Case ID" bottom="Created Date" />,
        label: "Case ID",
        width: 152,
        sorter: byText("caseId"),
        render: stacked("caseId", "createdDate"),
    },
    {
        key: "masterNo",
        title: <StackedTitle top="Master No." bottom="Client No." />,
        label: "Master No.",
        width: 153,
        sorter: byText("masterNo"),
        render: (_, row) => (
            <span className="case-master">
                <StackedTitle top={row.masterNo} bottom={row.clientNo} />
                {row.edd && (
                    <Tooltip title="EDD Form">
                        <span className="case-edd-icon"><EddFormIcon /></span>
                    </Tooltip>
                )}
            </span>
        ),
    },
    { key: "name", dataIndex: "name", title: "Full Name", width: 152, sorter: byText("name"), ellipsis: true },
    {
        key: "status",
        title: <StackedTitle top="Case Status" bottom="Sub Status" />,
        label: "Case Status",
        width: 153,
        sorter: byText("status"),
        render: stacked("status", "subStatus"),
    },
    { key: "osDays", dataIndex: "osDays", title: "OS Days", width: 152, sorter: (a, b) => a.osDays - b.osDays },
    {
        key: "assignee",
        title: <StackedTitle top="Assignee" bottom="Case Level" />,
        label: "Assignee",
        width: 153,
        sorter: byText("assignee"),
        render: stacked("assignee", "level"),
    },
];

const LABELS = Object.fromEntries(COLUMNS.map(({ key, title, label }) => [key, label ?? title]));
const FILTER_COLUMNS = [
    ...COLUMNS.map(({ key }) => ({ key, label: LABELS[key], type: key === "osDays" ? "Number" : "String" })),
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
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState([]);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [shown, setShown] = useState(ALL_KEYS);
    const [columnsOpen, setColumnsOpen] = useState(false);
    const loading = useLoading(`${tab}-${closed}`);
    const source = getCases();

    const rows = useMemo(() => {
        const search = query.trim().toLowerCase();
        const list = source.filter((row) => (tab === "all" || row.assignee === CURRENT_USER) && (row.status === "Closed") === closed);
        return filterRows(list, filters, FILTER_COLUMNS)
            .filter((row) => EXPORT_KEYS.some((key) => String(row[key]).toLowerCase().includes(search)));
    }, [source, tab, closed, query, filters]);

    const changeTab = (key) => {
        setQuery("");
        setFilters([]);
        setPage(1);
        setParams(key === "all" ? { tab: "all" } : {}, { replace: true });
    };

    const exportRows = () => {
        downloadFile("case_workflow.csv", [EXPORT_KEYS, ...rows.map((row) => EXPORT_KEYS.map((key) => row[key]))].map((line) => line.join(",")).join("\n"));
        message.success("Exported successfully.");
    };

    const columns = [
        ...COLUMNS.filter((column) => shown.includes(column.key)),
        {
            key: "action",
            title: "Action",
            width: 90,
            align: "center",
            fixed: "right",
            className: "kyc-history-action batch-action-cell",
            render: (_, row) => (
                <ActionButton label={`Edit ${row.caseId}`} tip="Edit" to={withQuery(CASE_DETAIL_PATH, { caseId: row.caseId })}>
                    <RowEditIcon />
                </ActionButton>
            ),
        },
    ];

    return (
        <div className="case-workflow">
            <SegmentTabs label="Cases" items={CASE_TABS} value={tab} onChange={changeTab} />

            <div className="kyc-history-actions batch-toolbar">
                <SearchInput
                    aria-label="Search cases"
                    value={query}
                    onSearch={(text) => {
                        setQuery(text);
                        setPage(1);
                    }}
                />
                <FilterModal
                    label="Filter cases"
                    columns={FILTER_COLUMNS}
                    value={filters}
                    onChange={(value) => {
                        setFilters(value);
                        setPage(1);
                    }}
                />
                <Tooltip title="Show/Hide Columns">
                    <Button
                        type="text"
                        className={`kyc-history-filter${shown.length < COLUMNS.length ? " batch-tool-active" : ""}`}
                        aria-label="Show or hide columns"
                        onClick={() => setColumnsOpen(true)}
                    >
                        <ColumnsIcon />
                    </Button>
                </Tooltip>
                <Tooltip title={closed ? "Hide Closed" : "Show Closed"}>
                    <Button
                        type="text"
                        className={`kyc-history-filter batch-tool${closed ? " batch-tool-active" : ""}`}
                        aria-label={closed ? "Hide closed cases" : "Show closed cases"}
                        aria-pressed={closed}
                        onClick={() => {
                            setClosed(!closed);
                            setPage(1);
                        }}
                    >
                        <ClosedCaseIcon />
                    </Button>
                </Tooltip>
                <Tooltip title="Export">
                    <Button type="text" className="kyc-history-filter" aria-label="Export cases" onClick={exportRows}><ExportIcon /></Button>
                </Tooltip>
            </div>

            <DataTable
                className="kyc-history-table batch-table case-table"
                loading={loading}
                columns={columns}
                dataSource={rows}
                tableLayout="fixed"
                scroll={{ x: 1158 }}
                pagination={{ current: page, pageSize, position: ["none"] }}
                onChange={(_, __, ___, extra) => {
                    if (extra.action === "sort") setPage(1);
                }}
            />
            <TablePager page={page} pageSize={pageSize} total={rows.length} onPage={setPage} onPageSize={setPageSize} />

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
                    options={COLUMNS.map(({ key }) => ({ value: key, label: LABELS[key], disabled: key === FIXED_KEY }))}
                    value={shown}
                    onChange={setShown}
                />
            </Drawer>
        </div>
    );
}
