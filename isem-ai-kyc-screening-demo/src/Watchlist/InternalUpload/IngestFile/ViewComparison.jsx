import { useState } from "react";
import { Input, Modal } from "antd";
import DataTable from "../../../components/DataTable/DataTable";
import { ModalCloseIcon, SearchIcon } from "../../../assets/SVGIcon/SVGLogo";
import MatchChip from "../../../components/MatchChip";
import SegmentTabs from "../../../components/SegmentTabs";
import StackedTitle from "../../../components/StackedTitle";
import { getComparison } from "./duplicateData";

const TABS = [
    { key: "general", label: "General Info" },
    { key: "case", label: "Case Info" },
    { key: "watchlist", label: "Watchlist Record" },
];

const byText = (key) => (a, b) => String(a[key]).localeCompare(String(b[key]));

const FIELD_COLUMNS = [
    { key: "field", dataIndex: "field", title: "Input Field", width: 323, sorter: byText("field") },
    { key: "existing", dataIndex: "existing", title: "Existing Record", width: 323, sorter: byText("existing") },
    { key: "duplicate", dataIndex: "duplicate", title: "Duplicate Record", width: 323, sorter: byText("duplicate") },
];

const RECORD_COLUMNS = [
    {
        key: "source",
        dataIndex: "source",
        title: <StackedTitle top="Info Source" bottom="Entity ID" />,
        width: 126,
        sorter: byText("source"),
        render: (source, row) => <StackedTitle top={source} bottom={row.entityId} />,
    },
    { key: "name", dataIndex: "name", title: "Name Match", width: 117, sorter: byText("name"), render: (value) => <MatchChip value={value} /> },
    { key: "face", dataIndex: "face", title: "Face Match", width: 115, sorter: byText("face"), render: (value) => <MatchChip value={value} /> },
    { key: "findings", dataIndex: "findings", title: "Findings", width: 118, sorter: byText("findings") },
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
    const text = query.trim().toLowerCase();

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
                    <Input
                        className="kyc-history-search"
                        placeholder="Search"
                        aria-label="Search fields"
                        prefix={<SearchIcon />}
                        allowClear
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                </div>
            )}
            {data && (
                <DataTable
                    className="kyc-history-table compare-table"
                    columns={FIELD_COLUMNS}
                    dataSource={data[tab].filter((item) =>
                        [item.field, item.existing, item.duplicate].some((value) => String(value).toLowerCase().includes(text)))}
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
