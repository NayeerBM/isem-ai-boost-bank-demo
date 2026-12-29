import { useState } from "react";
import { filterRows } from "../utils/filterRows";
import { PAGE_SIZES } from "../utils/pageSizes";
import { searchRows } from "../utils/searchRows";

export default function useTable(source, filterColumns, searchKeys = filterColumns.map(({ key }) => key)) {
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState([]);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const rows = searchRows(filterRows(source, filters, filterColumns), query, searchKeys);

    const search = (value) => {
        setQuery(value);
        setPage(1);
    };

    const filter = (value) => {
        setFilters(value);
        setPage(1);
    };

    const reset = () => {
        search("");
        filter([]);
    };

    return {
        rows,
        reset,
        searchProps: { value: query, onSearch: search },
        filterProps: { columns: filterColumns, value: filters, onChange: filter },
        tableProps: {
            dataSource: rows,
            pagination: { current: page, pageSize, position: ["none"] },
            onChange: (_, __, ___, { action }) => {
                if (action === "sort") setPage(1);
            },
        },
        pagerProps: { page, pageSize, total: rows.length, onPage: setPage, onPageSize: setPageSize },
    };
}
