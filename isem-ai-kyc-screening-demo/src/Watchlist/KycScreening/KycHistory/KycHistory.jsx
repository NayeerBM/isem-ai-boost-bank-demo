import { useState } from "react";
import { Tag, Tooltip } from "antd";
import DataTable from "../../../components/DataTable/DataTable";
import SearchInput from "../../../components/SearchInput";
import { ViewIcon } from "../../../assets/SVGIcon/SVGLogo";
import { HISTORY_ROWS, HISTORY_TABS } from "../kycScreeningData";
import TablePager from "../../../components/TablePager";
import FilterModal from "../../../components/FilterModal/FilterModal";
import { KYC_SEARCH_RESULTS_PATH, UBO_MATCH_SELECTION_PATH } from "../../../routePaths";
import { useSearchParams } from "react-router-dom";
import LinkButton from "../../../components/LinkButton";
import { withQuery } from "../../../utils/withQuery";
import { actionColumn, column, toFilterColumns } from "../../../utils/tableColumns";
import useLoading from "../../../hooks/useLoading";
import useTable from "../../../hooks/useTable";
import SegmentTabs from "../../../components/SegmentTabs";
import "./KycHistory.scss";

const COLUMNS = [
    column("parameter", "Search Parameters", 266),
    column("screenedDate", "Screened Date", 270, { type: "Date" }),
    column("screenedBy", "Screened by", 266),
    column("status", "Document Status", 266, {
        render: (status) => <Tag className={`kyc-status kyc-status-${status.toLowerCase()}`}>{status}</Tag>,
    }),
];
const FILTER_COLUMNS = toFilterColumns(COLUMNS);

const VIEW_PATHS = {
    ubo: ({ company, registrationNo }) => withQuery(UBO_MATCH_SELECTION_PATH, { company, registrationNo }),
    name: ({ parameter }) => withQuery(KYC_SEARCH_RESULTS_PATH, { name: parameter }),
};

function pickHistoryTab(type) {
    return HISTORY_TABS.some((item) => item.key === type) ? type : HISTORY_TABS[0].key;
}

export default function KycHistory() {
    const [params] = useSearchParams();
    const [tab, setTab] = useState(() => pickHistoryTab(params.get("type")));
    const loading = useLoading(tab);

    const { searchProps, filterProps, tableProps, pagerProps } = useTable(HISTORY_ROWS[tab], FILTER_COLUMNS);

    const columns = [
        ...COLUMNS,
        {
            ...actionColumn((_, row) => (
                <Tooltip title="View">
                    <LinkButton
                        type="text"
                        className="kyc-history-view"
                        aria-label={`View ${row.parameter}`}
                        to={VIEW_PATHS[tab](row)}
                    >
                        <ViewIcon />
                    </LinkButton>
                </Tooltip>
            )),
            className: "kyc-history-action",
        },
    ];

    const changeTab = (key) => {
        setTab(key);
        filterProps.onChange([]);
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
                <SearchInput aria-label="Search history" {...searchProps} />

                <FilterModal label="Filter history" {...filterProps} />
            </div>

            <DataTable
                className="kyc-history-table"
                loading={loading}
                columns={columns}
                {...tableProps}
            />

            <TablePager {...pagerProps} />
        </div>
    );
}
