import DataTable from "../../components/DataTable/DataTable";
import SearchInput from "../../components/SearchInput";
import useLoading from "../../hooks/useLoading";
import useTable from "../../hooks/useTable";
import { FileDownloadIcon, ViewIcon } from "../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../components/ActionButton";
import TablePager from "../../components/TablePager";
import FilterModal from "../../components/FilterModal/FilterModal";
import { QUESTNET_NEW_SCREENING_PATH, QUESTNET_SCREENING_DETAIL_PATH } from "../../routePaths";
import { downloadFile } from "../../utils/downloadFile";
import { actionColumn, toFilterColumns, tooltipColumn } from "../../utils/tableColumns";
import { withQuery } from "../../utils/withQuery";
import LinkButton from "../../components/LinkButton";
import { getScreenings } from "./questnetScreeningData";
import { screeningReport } from "./questnetReport";
import "../KycScreening/KycHistory/KycHistory.scss";
import "../BatchScreening/BatchScreening.scss";
import "./QuestnetScreening.scss";

const COLUMNS = [
    tooltipColumn("orderId", "Order ID", 100),
    tooltipColumn("requestedDate", "Requested Date", 130, { type: "Date" }),
    tooltipColumn("policyNo", "Policy No.", 100),
    tooltipColumn("requesterName", "Requester Name", 130),
    tooltipColumn("requestedEntityName", "Requested Entity Name", 190),
    tooltipColumn("requestedEntityNumber", "Requested Entity Number", 190),
    tooltipColumn("fileRefNo", "File Ref No.", 100),
    tooltipColumn("requesterId", "Requester ID", 127),
];
const FILTER_COLUMNS = toFilterColumns(COLUMNS);

export default function QuestnetScreening() {
    const loading = useLoading("questnet");
    const { searchProps, filterProps, tableProps, pagerProps } = useTable(getScreenings(), FILTER_COLUMNS);

    const columns = [
        ...COLUMNS,
        actionColumn((_, row) => (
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
        )),
    ];

    return (
        <div className="questnet-screening">
            <div className="kyc-history-actions batch-toolbar">
                <SearchInput aria-label="Search screenings" {...searchProps} />
                <FilterModal label="Filter screenings" {...filterProps} />
                <LinkButton className="questnet-new-button" to={QUESTNET_NEW_SCREENING_PATH}>
                    New Screening
                </LinkButton>
            </div>

            <DataTable
                className="kyc-history-table batch-table questnet-table"
                loading={loading}
                columns={columns}
                {...tableProps}
            />

            <TablePager {...pagerProps} />
        </div>
    );
}
