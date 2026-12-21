import { useMemo, useState } from "react";
import { Button, Input, Pagination, Select, Table, Tag } from "antd";
import {
    ChevronLeftIcon,
    ChevronRightIcon,
    SearchIcon,
    SelectChevronIcon,
    SortIcon,
    ViewIcon,
} from "../../../assets/SVGIcon/SVGLogo";
import { HISTORY_ROWS, HISTORY_TABS, PAGE_SIZE_OPTIONS } from "../kycScreeningData";
import FilterPopover from "../FilterPopover/FilterPopover";
import { KYC_SEARCH_RESULTS_PATH, UBO_MATCH_SELECTION_PATH } from "../../../routePaths";
import { applyFilter } from "../../../utils/applyFilter";
import { useSearchParams } from "react-router-dom";
import LinkButton from "../../../components/LinkButton";
import { withQuery } from "../../../utils/withQuery";
import "./KycHistory.scss";

function SortableTitle({ label }) {
    return (
        <span className="kyc-history-th">
            {label}
            <SortIcon />
        </span>
    );
}

const ACTION_COLUMN = {
    key: "action",
    title: "Action",
    width: 90,
    align: "center",
    // Stays in view when the table scrolls sideways (zoomed in, narrow window).
    fixed: "right",
    className: "kyc-history-action",
};

// Figma table width (1158): below it the table scrolls and Action stays pinned.
const TABLE_WIDTH = 1158;

const COLUMNS = [
    {
        key: "parameter",
        dataIndex: "parameter",
        title: <SortableTitle label="Search Parameters" />,
        width: 266,
        sorter: (a, b) => a.parameter.localeCompare(b.parameter),
    },
    {
        key: "screenedDate",
        dataIndex: "screenedDate",
        title: <SortableTitle label="Screened Date" />,
        width: 270,
        sorter: (a, b) => a.screenedAt - b.screenedAt,
    },
    {
        key: "screenedBy",
        dataIndex: "screenedBy",
        title: <SortableTitle label="Screened by" />,
        width: 266,
        sorter: (a, b) => a.screenedBy.localeCompare(b.screenedBy),
    },
    {
        key: "status",
        dataIndex: "status",
        title: <SortableTitle label="Document Status" />,
        width: 266,
        sorter: (a, b) => a.status.localeCompare(b.status),
        render: (status) => (
            <Tag className={`kyc-status kyc-status-${status.toLowerCase()}`}>{status}</Tag>
        ),
    },
];

const ACTION_RENDER = {
    // Opens Match Selection with the row's search values.
    ubo: (_, row) => (
        <LinkButton
            type="text"
            className="kyc-history-view"
            aria-label={`View ${row.parameter}`}
            to={withQuery(UBO_MATCH_SELECTION_PATH, { company: row.company, registrationNo: row.registrationNo })}
        >
            <ViewIcon />
        </LinkButton>
    ),
    // Opens the Name search results URL (empty page until it is built).
    name: (_, row) => (
        <LinkButton
            type="text"
            className="kyc-history-view"
            aria-label={`View ${row.parameter}`}
            to={withQuery(KYC_SEARCH_RESULTS_PATH, { name: row.parameter })}
        >
            <ViewIcon />
        </LinkButton>
    ),
};

// "type=name" in the URL opens the Name Screening list; UBO otherwise.
function pickHistoryTab(type) {
    return HISTORY_TABS.some((item) => item.key === type) ? type : HISTORY_TABS[0].key;
}

function renderPageItem(page, type, element) {
    if (type === "prev") {
        return <ChevronLeftIcon className="kyc-pagination-arrow" />;
    }
    if (type === "next") {
        return <ChevronRightIcon className="kyc-pagination-arrow" />;
    }
    if (type === "jump-prev" || type === "jump-next") {
        return <span className="kyc-pagination-ellipsis">...</span>;
    }
    return element;
}

export default function KycHistory() {
    const [params] = useSearchParams();
    const [tab, setTab] = useState(() => pickHistoryTab(params.get("type")));
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
    const [hidden, setHidden] = useState({});
    const filterGroups = useMemo(() => [
        { key: "status", label: "Document Status" },
        { key: "screenedBy", label: "Screened by" },
    ].map((group) => ({
        ...group,
        options: [...new Set(HISTORY_ROWS[tab].map((row) => row[group.key]))].sort(),
    })), [tab]);

    const rows = useMemo(() => {
        const text = query.trim().toLowerCase();
        return applyFilter(HISTORY_ROWS[tab], hidden).filter((row) =>
            [row.parameter, row.screenedDate, row.screenedBy, row.status]
                .some((value) => value.toLowerCase().includes(text)));
    }, [tab, query, hidden]);

    const columns = useMemo(
        () => [...COLUMNS, { ...ACTION_COLUMN, render: ACTION_RENDER[tab] }],
        [tab],
    );

    const changeTab = (key) => {
        setTab(key);
        setHidden({});
        setPage(1);
    };

    return (
        <div className="kyc-history">
            <div className="kyc-segment" role="tablist" aria-label="Screening type">
                {HISTORY_TABS.map((item) => {
                    const active = item.key === tab;
                    return (
                        <Button
                            key={item.key}
                            type="text"
                            role="tab"
                            aria-selected={active}
                            className={`kyc-segment-item kyc-history-tab kyc-history-tab-${item.key}${active ? " kyc-segment-item-active" : ""}`}
                            onClick={() => changeTab(item.key)}
                        >
                            {item.label}
                        </Button>
                    );
                })}
            </div>

            <div className="kyc-history-actions">
                <Input
                    className="kyc-history-search"
                    placeholder="Search"
                    aria-label="Search history"
                    prefix={<SearchIcon />}
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setPage(1);
                    }}
                />

                <FilterPopover
                    label="Filter history"
                    groups={filterGroups}
                    hidden={hidden}
                    onChange={(value) => {
                        setHidden(value);
                        setPage(1);
                    }}
                />
            </div>

            <Table
                className="kyc-history-table"
                columns={columns}
                dataSource={rows}
                tableLayout="fixed"
                // antd's sorter tooltip stays on (devtest: "Click to sort ascending").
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
                    itemRender={renderPageItem}
                    onChange={setPage}
                />
                <Select
                    className="kyc-page-size"
                    popupClassName="kyc-page-size-dropdown"
                    value={pageSize}
                    suffixIcon={<SelectChevronIcon />}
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
