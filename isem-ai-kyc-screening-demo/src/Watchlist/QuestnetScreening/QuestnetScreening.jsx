import { useMemo, useState } from "react";
import { Button, Input, Pagination, Select, Table, Tooltip } from "antd";
import useLoading from "../../hooks/useLoading";
import { FileDownloadIcon, SearchIcon, ViewIcon } from "../../assets/SVGIcon/SVGLogo";
import FilterPopover from "../KycScreening/FilterPopover/FilterPopover";
import { PAGE_SIZE_OPTIONS } from "../KycScreening/kycScreeningData";
import { QUESTNET_NEW_SCREENING_PATH, QUESTNET_SCREENING_DETAIL_PATH } from "../../routePaths";
import { applyFilter } from "../../utils/applyFilter";
import { downloadFile } from "../../utils/downloadFile";
import { withQuery } from "../../utils/withQuery";
import LinkButton from "../../components/LinkButton";
import { getScreenings } from "./questnetScreeningData";
import { screeningReport } from "./questnetReport";
import "../KycScreening/KycHistory/KycHistory.scss";
import "../BatchScreening/BatchScreening.scss";
import "./QuestnetScreening.scss";

// Questnet Screening list (Figma V2.1.0 "Questnet Screening", 83247:266381):
// toolbar (search, filter, New Screening), table 1158 wide, pagination.

const TABLE_WIDTH = 1158;

const byText = (key) => (a, b) => String(a[key]).localeCompare(String(b[key]));

// Figma column widths; the first one also holds the 1px card border.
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

const SEARCH_KEYS = COLUMNS.map(([key]) => key);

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

export default function QuestnetScreening() {
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
    const [hidden, setHidden] = useState({});
    // antd Spin over the table while the list "loads" (devtest).
    const loading = useLoading("questnet");
    const source = getScreenings();

    const filterGroups = useMemo(() => [
        { key: "requesterName", label: "Requester Name" },
        { key: "requesterId", label: "Requester ID" },
    ].map((group) => ({
        ...group,
        options: [...new Set(source.map((row) => row[group.key]))].sort(),
    })), [source]);

    const rows = useMemo(() => {
        const search = query.trim().toLowerCase();
        return applyFilter(source, hidden).filter((row) =>
            SEARCH_KEYS.some((key) => String(row[key]).toLowerCase().includes(search)));
    }, [source, query, hidden]);

    const columns = [
        ...COLUMNS.map(([key, title, width, sorter]) => ({
            key,
            dataIndex: key,
            title,
            width,
            sorter: sorter ?? byText(key),
            ellipsis: { showTitle: false },
            // Long names are cut with "..." and shown in full in a tooltip.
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
                <FilterPopover
                    label="Filter screenings"
                    groups={filterGroups}
                    hidden={hidden}
                    onChange={(value) => {
                        setHidden(value);
                        setPage(1);
                    }}
                />
                <LinkButton type="text" className="questnet-new-button" to={QUESTNET_NEW_SCREENING_PATH}>
                    New Screening
                </LinkButton>
            </div>

            <Table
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
        </div>
    );
}
