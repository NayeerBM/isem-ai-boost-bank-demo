import DataTable from "../../components/DataTable/DataTable";
import { useState } from "react";
import TablePager from "../../components/TablePager";
import { PAGE_SIZES } from "../../utils/pageSizes";
import "../KycScreening/KycHistory/KycHistory.scss";
import "../BatchScreening/BatchScreening.scss";
import "./Maintenance.scss";

export default function PagedTable({ rows, className = "", ...props }) {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const current = Math.min(page, Math.max(1, Math.ceil(rows.length / pageSize)));

    return (
        <>
            <DataTable
                className={`kyc-history-table batch-table maintenance-table ${className}`}
                dataSource={rows}
                tableLayout="fixed"
                scroll={{ x: 1158 }}
                pagination={{ current, pageSize, position: ["none"] }}
                {...props}
            />
            {rows.length > PAGE_SIZES[0] && (
                <TablePager page={current} pageSize={pageSize} total={rows.length} onPage={setPage} onPageSize={setPageSize} />
            )}
        </>
    );
}
