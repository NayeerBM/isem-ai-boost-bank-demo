import { useState } from "react";
import { Modal } from "antd";
import DataTable from "../../../components/DataTable/DataTable";
import SearchInput from "../../../components/SearchInput";
import { ModalCloseIcon } from "../../../assets/SVGIcon/SVGLogo";
import SegmentTabs from "../../../components/SegmentTabs";
import { searchRows } from "../../../utils/searchRows";
import { chipColumn, column, stackedColumn } from "../../../utils/tableColumns";
import { getComparison } from "./duplicateData";

const TABS = [
    { key: "general", label: "General Info" },
    { key: "case", label: "Case Info" },
    { key: "watchlist", label: "Watchlist Record" },
];

const FIELD_COLUMNS = [
    column("field", "Input Field", 323),
    column("existing", "Existing Record", 323),
    column("duplicate", "Duplicate Record", 323),
];
const SEARCH_KEYS = FIELD_COLUMNS.map(({ key }) => key);

const RECORD_COLUMNS = [
    stackedColumn("source", "entityId", "Info Source", "Entity ID", 126),
    chipColumn("name", "Name Match", 117),
    chipColumn("face", "Face Match", 115),
    column("findings", "Findings", 118),
];

function RecordTable({ title, rows }) {
    return (
        <section>
            <h3 className="text-title">{title}</h3>
            <DataTable
                className="kyc-history-table compare-table compare-record-table"
                columns={RECORD_COLUMNS}
                dataSource={rows}
                tableLayout="fixed"
                pagination={false}
            />
        </section>
    );
}

export default function ViewComparison({ row, onClose }) {
    const [tab, setTab] = useState(TABS[0].key);
    const [query, setQuery] = useState("");
    const data = row ? getComparison(row) : null;

    const changeTab = (key) => {
        setTab(key);
        setQuery("");
    };

    return (
        <Modal
            open={Boolean(row)}
            title="View Comparison"
            width={1010}
            centered
            footer={null}
            closeIcon={<ModalCloseIcon />}
            onCancel={onClose}
            afterClose={() => changeTab(TABS[0].key)}
            className="ingest-modal compare-modal"
        >
            <SegmentTabs label="Comparison" items={TABS} value={tab} onChange={changeTab} />
            {data && tab !== "watchlist" && (
                <div className="ingest-toolbar">
                    <SearchInput
                        aria-label="Search fields"
                        value={query}
                        onSearch={setQuery}
                    />
                </div>
            )}
            {data && (
                <DataTable
                    className="kyc-history-table compare-table"
                    columns={FIELD_COLUMNS}
                    dataSource={searchRows(data[tab], query, SEARCH_KEYS)}
                    tableLayout="fixed"
                    pagination={false}
                />
            )}
            {data && tab === "watchlist" && (
                <div className="compare-records">
                    <RecordTable title="Existing Record" rows={data.existingRecords} />
                    <RecordTable title="Duplicate Record" rows={data.duplicateRecords} />
                </div>
            )}
        </Modal>
    );
}
