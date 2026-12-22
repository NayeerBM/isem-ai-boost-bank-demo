import { useState } from "react";
import DataTable from "./DataTable/DataTable";
import TablePager from "./TablePager";
import { PAGE_SIZES } from "../utils/pageSizes";
import "../Watchlist/KycScreening/KycHistory/KycHistory.scss";
import "../Watchlist/BatchScreening/BatchScreening.scss";
import "../Watchlist/Maintenance/Maintenance.scss";

export default function PagedTable({ rows, className = "", ...props }) {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const current = Math.min(page, Math.max(1, Math.ceil(rows.length / pageSize)));

    return (
        <>
            <DataTable
                className={`kyc-history-table batch-table maintenance-table ${className}`}
                dataSource={rows}
                pagination={{ current, pageSize, position: ["none"] }}
                {...props}
            />
            {rows.length > PAGE_SIZES[0] && (
                <TablePager page={current} pageSize={pageSize} total={rows.length} onPage={setPage} onPageSize={setPageSize} />
            )}
        </>
    );
}
