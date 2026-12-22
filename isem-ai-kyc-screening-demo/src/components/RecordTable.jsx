import DataTable from "./DataTable/DataTable";
import SearchInput from "./SearchInput";
import FilterModal from "./FilterModal/FilterModal";
import TablePager from "./TablePager";
import useLoading from "../hooks/useLoading";
import useTable from "../hooks/useTable";
import { actionColumn, sortBy } from "../utils/tableColumns";
import { PAGE_SIZES } from "../utils/pageSizes";
import "../Watchlist/KycScreening/KycHistory/KycHistory.scss";
import "../Watchlist/BatchScreening/BatchScreening.scss";
import "../Watchlist/Maintenance/Maintenance.scss";

const DATE = /^\d{2}-\d{2}-\d{4}$/;

function columnType(rows, key) {
    const sample = rows.map((row) => row[key]).find((value) => value !== undefined && value !== "-") ?? "";
    if (DATE.test(sample)) return "Date";
    return typeof sample === "number" ? "Number" : "String";
}

export default function RecordTable({ name, columns, rows, action, extra, plain, selected, onSelect, className = "", scrollX }) {
    const loading = useLoading(name);
    const filterColumns = columns.map(({ key, title, label = title }) => ({ key, label, type: columnType(rows, key) }));
    const { rows: shown, searchProps, filterProps, tableProps, pagerProps } = useTable(rows, filterColumns, Object.keys(rows[0] ?? {}));

    const tableColumns = columns.map((item) => ({ dataIndex: item.key, sorter: sortBy(item.key), ...item }));
    if (action) tableColumns.push(actionColumn(action));

    return (
        <section className="record-table">
            {!plain && (
                <div className="kyc-history-actions batch-toolbar">
                    <SearchInput aria-label={`Search ${name}`} {...searchProps} />
                    <FilterModal label={`Filter ${name}`} {...filterProps} />
                    {extra}
                </div>
            )}
            <DataTable
                className={`kyc-history-table batch-table maintenance-table ${className}`}
                loading={loading}
                columns={tableColumns}
                scroll={scrollX && { x: scrollX }}
                {...tableProps}
                rowSelection={onSelect && {
                    type: "radio",
                    columnWidth: 50,
                    selectedRowKeys: selected ? [selected] : [],
                    onChange: ([key]) => onSelect(key),
                }}
                onRow={onSelect && ((row) => ({ onClick: () => onSelect(row.key) }))}
            />
            {shown.length > PAGE_SIZES[0] && (
                <TablePager {...pagerProps} />
            )}
        </section>
    );
}
