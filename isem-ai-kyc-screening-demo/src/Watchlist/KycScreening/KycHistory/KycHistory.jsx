import { useMemo, useState } from "react";
import { Input, Tag, Tooltip } from "antd";
import DataTable from "../../../components/DataTable/DataTable";
import {
    SearchIcon,
    ViewIcon,
} from "../../../assets/SVGIcon/SVGLogo";
import { HISTORY_ROWS, HISTORY_TABS } from "../kycScreeningData";
import TablePager from "../../../components/TablePager";
import { PAGE_SIZES } from "../../../utils/pageSizes";
import FilterModal from "../../../components/FilterModal/FilterModal";
import { KYC_SEARCH_RESULTS_PATH, UBO_MATCH_SELECTION_PATH } from "../../../routePaths";
import { filterRows } from "../../../utils/filterRows";
import { useSearchParams } from "react-router-dom";
import LinkButton from "../../../components/LinkButton";
import { withQuery } from "../../../utils/withQuery";
import useLoading from "../../../hooks/useLoading";
import SegmentTabs from "../../../components/SegmentTabs";
import "./KycHistory.scss";

const ACTION_COLUMN = {
    key: "action",
    title: "Action",
    width: 90,
    align: "center",
    fixed: "right",
    className: "kyc-history-action",
};

const TABLE_WIDTH = 1158;

const COLUMNS = [
    {
        key: "parameter",
        dataIndex: "parameter",
        title: "Search Parameters",
        width: 266,
        sorter: (a, b) => a.parameter.localeCompare(b.parameter),
    },
    {
        key: "screenedDate",
        dataIndex: "screenedDate",
        title: "Screened Date",
        width: 270,
        sorter: (a, b) => a.screenedAt - b.screenedAt,
    },
    {
        key: "screenedBy",
        dataIndex: "screenedBy",
        title: "Screened by",
        width: 266,
        sorter: (a, b) => a.screenedBy.localeCompare(b.screenedBy),
    },
    {
        key: "status",
        dataIndex: "status",
        title: "Document Status",
        width: 266,
        sorter: (a, b) => a.status.localeCompare(b.status),
        render: (status) => (
            <Tag className={`kyc-status kyc-status-${status.toLowerCase()}`}>{status}</Tag>
        ),
    },
];

const FILTER_COLUMNS = COLUMNS.map(({ key, title }) => ({ key, label: title, type: key === "screenedDate" ? "Date" : "String" }));

const ACTION_RENDER = {
    ubo: (_, row) => (
        <Tooltip title="View">
            <LinkButton
                type="text"
                className="kyc-history-view"
                aria-label={`View ${row.parameter}`}
                to={withQuery(UBO_MATCH_SELECTION_PATH, { company: row.company, registrationNo: row.registrationNo })}
            >
                <ViewIcon />
            </LinkButton>
        </Tooltip>
    ),
    name: (_, row) => (
        <Tooltip title="View">
            <LinkButton
                type="text"
                className="kyc-history-view"
                aria-label={`View ${row.parameter}`}
                to={withQuery(KYC_SEARCH_RESULTS_PATH, { name: row.parameter })}
            >
                <ViewIcon />
            </LinkButton>
        </Tooltip>
    ),
};

function pickHistoryTab(type) {
    return HISTORY_TABS.some((item) => item.key === type) ? type : HISTORY_TABS[0].key;
}

export default function KycHistory() {
    const [params] = useSearchParams();
    const [tab, setTab] = useState(() => pickHistoryTab(params.get("type")));
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [filters, setFilters] = useState([]);
    const loading = useLoading(tab);

    const rows = useMemo(() => {
        const text = query.trim().toLowerCase();
        return filterRows(HISTORY_ROWS[tab], filters, FILTER_COLUMNS).filter((row) =>
            [row.parameter, row.screenedDate, row.screenedBy, row.status]
                .some((value) => value.toLowerCase().includes(text)));
    }, [tab, query, filters]);

    const columns = useMemo(
        () => [...COLUMNS, { ...ACTION_COLUMN, render: ACTION_RENDER[tab] }],
        [tab],
    );

    const changeTab = (key) => {
        setTab(key);
        setFilters([]);
        setPage(1);
    };

    return (
        <div className="kyc-history">
            <SegmentTabs
                label="Screening type"
                size="body"
                items={HISTORY_TABS.map((item) => ({ ...item, className: `kyc-history-tab-${item.key}` }))}
                value={tab}
                onChange={changeTab}
            />

            <div className="kyc-history-actions">
                <Input
                    className="kyc-history-search"
                    placeholder="Search"
                    aria-label="Search history"
                    prefix={<SearchIcon />}
                    allowClear
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setPage(1);
                    }}
                />

                <FilterModal
                    label="Filter history"
                    columns={FILTER_COLUMNS}
                    value={filters}
                    onChange={(value) => {
                        setFilters(value);
                        setPage(1);
                    }}
                />
            </div>

            <DataTable
                className="kyc-history-table"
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
