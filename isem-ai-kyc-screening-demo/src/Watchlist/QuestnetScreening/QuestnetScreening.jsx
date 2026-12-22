import { useMemo, useState } from "react";
import { Input, Tooltip } from "antd";
import DataTable from "../../components/DataTable/DataTable";
import useLoading from "../../hooks/useLoading";
import { FileDownloadIcon, SearchIcon, ViewIcon } from "../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../components/ActionButton";
import TablePager from "../../components/TablePager";
import { PAGE_SIZES } from "../../utils/pageSizes";
import FilterModal from "../../components/FilterModal/FilterModal";
import { QUESTNET_NEW_SCREENING_PATH, QUESTNET_SCREENING_DETAIL_PATH } from "../../routePaths";
import { filterRows } from "../../utils/filterRows";
import { downloadFile } from "../../utils/downloadFile";
import { withQuery } from "../../utils/withQuery";
import LinkButton from "../../components/LinkButton";
import { getScreenings } from "./questnetScreeningData";
import { screeningReport } from "./questnetReport";
import "../KycScreening/KycHistory/KycHistory.scss";
import "../BatchScreening/BatchScreening.scss";
import "./QuestnetScreening.scss";

const TABLE_WIDTH = 1158;

const byText = (key) => (a, b) => String(a[key]).localeCompare(String(b[key]));

const COLUMNS = [
    ["orderId", "Order ID", 100],
    ["requestedDate", "Requested Date", 130, (a, b) => a.requestedAt - b.requestedAt],
    ["policyNo", "Policy No.", 100],
    ["requesterName", "Requester Name", 130],
    ["requestedEntityName", "Requested Entity Name", 190],
    ["requestedEntityNumber", "Requested Entity Number", 190],
    ["fileRefNo", "File Ref No.", 100],
    ["requesterId", "Requester ID", 127],
];

const FILTER_COLUMNS = COLUMNS.map(([key, label]) => ({ key, label, type: key === "requestedDate" ? "Date" : "String" }));
const SEARCH_KEYS = COLUMNS.map(([key]) => key);

export default function QuestnetScreening() {
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [filters, setFilters] = useState([]);
    const loading = useLoading("questnet");
    const source = getScreenings();

    const rows = useMemo(() => {
        const search = query.trim().toLowerCase();
        return filterRows(source, filters, FILTER_COLUMNS).filter((row) =>
            SEARCH_KEYS.some((key) => String(row[key]).toLowerCase().includes(search)));
    }, [source, query, filters]);

    const columns = [
        ...COLUMNS.map(([key, title, width, sorter]) => ({
            key,
            dataIndex: key,
            title,
            width,
            sorter: sorter ?? byText(key),
            ellipsis: { showTitle: false },
            render: (value) => <Tooltip title={value} placement="topLeft">{value}</Tooltip>,
        })),
        {
            key: "action",
            title: "Action",
            width: 90,
            align: "center",
            fixed: "right",
            className: "kyc-history-action batch-action-cell",
            render: (_, row) => (
                <>
                    <ActionButton
                        label={`View ${row.orderId}`}
                        tip="View"
                        to={withQuery(QUESTNET_SCREENING_DETAIL_PATH, { orderId: row.orderId })}
                    >
                        <ViewIcon />
                    </ActionButton>
                    <ActionButton
                        label={`Download ${row.orderId} report`}
                        tip="Download Report"
                        onClick={() => downloadFile(`${row.orderId}_questnet_report.csv`, screeningReport(row))}
                    >
                        <FileDownloadIcon />
                    </ActionButton>
                </>
            ),
        },
    ];

    return (
        <div className="questnet-screening">
            <div className="kyc-history-actions batch-toolbar">
                <Input
                    className="kyc-history-search"
                    placeholder="Search"
                    aria-label="Search screenings"
                    prefix={<SearchIcon />}
                    allowClear
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setPage(1);
                    }}
                />
                <FilterModal
                    label="Filter screenings"
                    columns={FILTER_COLUMNS}
                    value={filters}
                    onChange={(value) => {
                        setFilters(value);
                        setPage(1);
                    }}
                />
                <LinkButton type="text" className="questnet-new-button" to={QUESTNET_NEW_SCREENING_PATH}>
                    New Screening
                </LinkButton>
            </div>

            <DataTable
                className="kyc-history-table batch-table questnet-table"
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
        </div>
    );
}
