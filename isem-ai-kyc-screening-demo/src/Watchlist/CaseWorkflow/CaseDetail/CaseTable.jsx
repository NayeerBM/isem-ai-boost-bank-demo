import { useState } from "react";
import { Input } from "antd";
import DataTable from "../../../components/DataTable/DataTable";
import { SearchIcon } from "../../../assets/SVGIcon/SVGLogo";
import FilterModal from "../../../components/FilterModal/FilterModal";
import TablePager from "../../../components/TablePager";
import useLoading from "../../../hooks/useLoading";
import { filterRows } from "../../../utils/filterRows";
import { PAGE_SIZES } from "../../../utils/pageSizes";

const DATE = /^(\d{2})-(\d{2})-(\d{4})$/;
const sortable = (value) => String(value ?? "").replace(DATE, "$3$2$1");

function columnType(rows, key) {
    const sample = rows.map((row) => row[key]).find((value) => value !== undefined && value !== "-") ?? "";
    if (DATE.test(sample)) return "Date";
    return typeof sample === "number" ? "Number" : "String";
}

export default function CaseTable({ name, columns, rows, action, selected, onSelect, className = "", scrollX }) {
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState([]);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const loading = useLoading(name);

    const filterColumns = columns.map(({ key, label, title }) => ({ key, label: label ?? title, type: columnType(rows, key) }));
    const search = query.trim().toLowerCase();
    const shown = filterRows(rows, filters, filterColumns)
        .filter((row) => Object.values(row).some((value) => String(value ?? "").toLowerCase().includes(search)));

    const tableColumns = columns.map(({ key, title, width, render, ellipsis }) => ({
        key,
        dataIndex: key,
        title,
        width,
        render,
        ellipsis,
        sorter: (a, b) => sortable(a[key]).localeCompare(sortable(b[key]), undefined, { numeric: true }),
    }));
    if (action) {
        tableColumns.push({
            key: "action",
            title: "Action",
            width: 90,
            align: "center",
            fixed: "right",
            className: "kyc-history-action batch-action-cell",
            render: action,
        });
    }

    const change = (setter) => (value) => {
        setter(value);
        setPage(1);
    };

    return (
        <section className="case-block">
            <div className="kyc-history-actions batch-toolbar">
                <Input
                    className="kyc-history-search"
                    placeholder="Search"
                    aria-label={`Search ${name}`}
                    prefix={<SearchIcon />}
                    allowClear
                    value={query}
                    onChange={(event) => change(setQuery)(event.target.value)}
                />
                <FilterModal label={`Filter ${name}`} columns={filterColumns} value={filters} onChange={change(setFilters)} />
            </div>
            <DataTable
                className={`kyc-history-table batch-table maintenance-table ${className}`}
                loading={loading}
                columns={tableColumns}
                dataSource={shown}
                tableLayout="fixed"
                scroll={{ x: scrollX ?? 864 }}
                pagination={{ current: page, pageSize, position: ["none"] }}
                rowSelection={onSelect && {
                    type: "radio",
                    columnWidth: 50,
                    selectedRowKeys: selected ? [selected] : [],
                    onChange: ([key]) => onSelect(key),
                }}
                onRow={onSelect && ((row) => ({ onClick: () => onSelect(row.key) }))}
                onChange={(_, __, ___, extra) => {
                    if (extra.action === "sort") setPage(1);
                }}
            />
            {shown.length > PAGE_SIZES[0] && (
                <TablePager page={page} pageSize={pageSize} total={shown.length} onPage={setPage} onPageSize={setPageSize} />
            )}
        </section>
    );
}
