import { useState } from "react";
import { Table } from "antd";
import "./DataTable.scss";

export default function DataTable({ loading = false, dataSource, className = "", tableLayout = "auto", ...props }) {
    const [held, setHeld] = useState([]);
    if (!loading && held !== dataSource) setHeld(dataSource);

    const rows = loading ? held : dataSource;

    return (
        <Table
            className={`data-table${rows.length ? "" : " data-table-empty"} ${className}`}
            loading={loading}
            dataSource={rows}
            tableLayout={tableLayout}
            {...props}
        />
    );
}
