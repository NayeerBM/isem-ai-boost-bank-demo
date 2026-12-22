import DataTable from "../../components/DataTable/DataTable";
import { fitColumns, PEOPLE_COLUMNS } from "./uboColumns";
import { CATEGORY_LABELS } from "./uboData";
import "../KycScreening/KycHistory/KycHistory.scss";
import "../BatchScreening/BatchScreening.scss";
import "../Maintenance/Maintenance.scss";

const DATE = /^(\d{2})-(\d{2})-(\d{4})$/;
const sortable = (value) => String(value).replace(DATE, "$3$2$1");

// In the modals every column of a table has the same width and charges have no number.
function modalColumns(category, width) {
    const columns = PEOPLE_COLUMNS[category].filter(({ key }) => key !== "no").map((column) => ({ ...column, width: 1 }));
    return fitColumns(columns, width).map((column) => ({
        ...column,
        dataIndex: column.key,
        sorter: (a, b) => sortable(a[column.key]).localeCompare(sortable(b[column.key]), undefined, { numeric: true }),
    }));
}

// The three lists of people in the screening and build-case modals. type: "checkbox", "radio" or none (read only).
export default function PeopleTables({ record, query = "", only, type, selected = [], onSelect, actions, boxed }) {
    const text = query.trim().toLowerCase();

    return Object.keys(CATEGORY_LABELS).map((category, index) => {
        const all = record[category].filter((row) => !only || only.includes(row.key));
        const rows = all.filter((row) => Object.values(row).some((value) => String(value).toLowerCase().includes(text)));
        if (only && !all.length) return null;

        const change = (keys) => {
            const onScreen = rows.map((row) => row.key);
            onSelect(type === "radio" ? keys : [...selected.filter((key) => !onScreen.includes(key)), ...keys.filter((key) => onScreen.includes(key))]);
        };

        return (
            <section key={category} className={`ubo-people${boxed ? " ubo-people-boxed" : ""}`}>
                <div className="ubo-people-head">
                    <h3 className="text-title">{CATEGORY_LABELS[category]}</h3>
                    {index === 0 && actions}
                </div>
                <DataTable
                    className={`kyc-history-table batch-table maintenance-table maintenance-table-tall${type && category !== "directors" ? " maintenance-table-middle" : ""}`}
                    columns={modalColumns(category, type ? 920 : 930)}
                    dataSource={rows}
                    tableLayout="fixed"
                    pagination={false}
                    rowSelection={type && {
                        type,
                        columnWidth: 50,
                        selectedRowKeys: selected.filter((key) => key.startsWith(category)),
                        onChange: change,
                    }}
                    onRow={type && ((row) => ({
                        onClick: () => {
                            if (type === "radio") onSelect([row.key]);
                            else onSelect(selected.includes(row.key) ? selected.filter((key) => key !== row.key) : [...selected, row.key]);
                        },
                    }))}
                />
            </section>
        );
    });
}
