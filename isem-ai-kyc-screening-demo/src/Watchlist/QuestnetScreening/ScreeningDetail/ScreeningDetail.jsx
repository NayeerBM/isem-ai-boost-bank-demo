import { useState } from "react";
import { Button, Empty } from "antd";
import { useSearchParams } from "react-router-dom";
import DataTable from "../../../components/DataTable/DataTable";
import SearchInput from "../../../components/SearchInput";
import LinkButton from "../../../components/LinkButton";
import FilterModal from "../../../components/FilterModal/FilterModal";
import SegmentTabs from "../../../components/SegmentTabs";
import useLoading from "../../../hooks/useLoading";
import { QUESTNET_SCREENING_PATH } from "../../../routePaths";
import { filterRows } from "../../../utils/filterRows";
import { searchRows } from "../../../utils/searchRows";
import { tooltipColumn } from "../../../utils/tableColumns";
import {
    DETAIL_TABS,
    findScreening,
    getCompanyRecord,
    MORE_TABS,
    RELATED_TABS,
} from "../questnetScreeningData";
import "../../KycScreening/KycHistory/KycHistory.scss";
import "../../KycScreening/UboMatchSelection/UboMatchSelection.scss";
import "./ScreeningDetail.scss";

const DATE = /^\d{2}-\d{2}-\d{4}$/;

const TWO = (first, second) => [[first[0], first[1], 579], [second[0], second[1], 579]];
const TABLES = {
    formerName: { columns: TWO(["name", "Former Name"], ["date", "Effective Date"]) },
    activity: { columns: TWO(["name", "Activity"], ["code", "SSIC Code"]) },
    amalgamation: { columns: TWO(["name", "Amalgamated Entity"], ["date", "Amalgamation Date"]) },
    liquidator: { columns: TWO(["name", "Liquidator"], ["date", "Appointment Date"]) },
    capital: {
        columns: [
            ["structure", "Capital Structure", 290],
            ["shares", "No. of Shares", 289],
            ["currency", "Currency", 290],
            ["amount", "Amount", 289],
        ],
    },
    charges: {
        columns: [
            ["date", "Charged Date", 160],
            ["number", "Charged No.", 160],
            ["charge", "Charges", 160],
            ["secured", "Amount Secured", 160],
            ["currency", "Currency", 160],
            ["satisfiedType", "Charge Satisfied Type", 179],
            ["satisfiedDate", "Charge Satisfied Date", 179],
        ],
    },
    related: { columns: TWO(["name", "Name"], ["date", "Appointment Date"]) },
    compliance: {
        columns: [
            ["agm", "Latest AGM Date", 386],
            ["ar", "Latest AR Date", 386],
            ["accounts", "A/C at Latest AGM Date", 386],
        ],
    },
};

function columnType(rows, key) {
    const sample = rows.map((row) => row[key]).find((value) => value && value !== "-") ?? "";
    if (DATE.test(sample)) return "Date";
    return /^[\d,]+$/.test(sample) ? "Number" : "String";
}

function DetailTable({ name, table, rows }) {
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState([]);
    const loading = useLoading(name);
    const keys = table.columns.map(([key]) => key);
    const filterColumns = table.columns.map(([key, label]) => ({ key, label, type: columnType(rows, key) }));

    return (
        <section className="questnet-table-block">
            <div className="kyc-history-actions questnet-table-actions">
                <SearchInput
                    aria-label={`Search ${table.columns[0][1]}`}
                    value={query}
                    onSearch={setQuery}
                />
                <FilterModal label={`Filter ${table.columns[0][1]}`} columns={filterColumns} value={filters} onChange={setFilters} />
            </div>
            <DataTable
                className="kyc-history-table questnet-detail-table"
                loading={loading}
                columns={table.columns.map(([key, title, width]) => tooltipColumn(key, title, width))}
                dataSource={searchRows(filterRows(rows, filters, filterColumns), query, keys)}
                pagination={false}
            />
        </section>
    );
}

function pick(value, items) {
    return items.some((item) => item.key === value) ? value : items[0].key;
}

export default function ScreeningDetail() {
    const [params, setParams] = useSearchParams();
    const order = findScreening(params.get("orderId"));
    const entityIndex = Math.min(Number(params.get("entity")) || 0, (order?.entities.length ?? 1) - 1);
    const tab = pick(params.get("tab"), DETAIL_TABS);
    const subTabs = tab === "more" ? MORE_TABS : RELATED_TABS;
    const sub = pick(params.get("sub"), subTabs);
    const entity = order?.entities[entityIndex];
    const record = entity ? getCompanyRecord(entity) : null;

    if (!order) {
        return (
            <div className="questnet-detail questnet-detail-missing">
                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Screening order not found">
                    <LinkButton type="primary" className="kyc-primary-button" to={QUESTNET_SCREENING_PATH}>Back</LinkButton>
                </Empty>
            </div>
        );
    }

    const update = (next) => {
        const values = { orderId: order.orderId, entity: entityIndex, tab, sub, ...next };
        const query = { orderId: values.orderId };
        if (values.entity) query.entity = String(values.entity);
        if (values.tab !== DETAIL_TABS[0].key) query.tab = values.tab;
        if (values.sub && (values.tab === "more" || values.tab === "related")) {
            const list = values.tab === "more" ? MORE_TABS : RELATED_TABS;
            if (values.sub !== list[0].key) query.sub = values.sub;
        }
        setParams(query, { replace: true });
    };

    const tables = {
        more: [[sub, TABLES[sub], record[sub]]],
        capital: [["capital", TABLES.capital, record.capital], ["charges", TABLES.charges, record.charges]],
        related: [[`related-${sub}`, TABLES.related, record.related[sub]]],
        compliance: [["compliance", TABLES.compliance, record.compliance]],
    }[tab];

    return (
        <div className="questnet-detail">
            <div className="questnet-record">
                <h3 className="text-title questnet-record-title">Search Record</h3>
                <div className="questnet-record-rows">
                    {order.entities.map((item, index) => {
                        const several = order.entities.length > 1;
                        const active = index === entityIndex;
                        return (
                            <Button
                                key={item.number}
                                type="text"
                                className={`questnet-record-row${several && !active ? " questnet-record-row-off" : ""}`}
                                aria-pressed={several ? active : undefined}
                                tabIndex={several ? 0 : -1}
                                onClick={several ? () => update({ entity: index }) : undefined}
                            >
                                <span className="questnet-chip">
                                    <strong>Entity Number:</strong>
                                    {` ${item.number}`}
                                </span>
                                <span className="questnet-chip">
                                    <strong>Entity Name:</strong>
                                    {` ${item.name}`}
                                </span>
                            </Button>
                        );
                    })}
                </div>
            </div>

            <section className="questnet-card">
                <h3 className="text-title questnet-card-title">Company Details</h3>
                <dl className="questnet-card-list">
                    {record.details.map(([label, value]) => (
                        <div key={label} className="questnet-card-row">
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <SegmentTabs
                label="Company record"
                className="questnet-tabs"
                items={DETAIL_TABS}
                value={tab}
                onChange={(key) => update({ tab: key, sub: undefined })}
            />

            {(tab === "more" || tab === "related") && (
                <SegmentTabs
                    label={tab === "more" ? "More details" : "Related entities"}
                    size="body"
                    className={`questnet-subtabs questnet-subtabs-${tab}`}
                    items={subTabs}
                    value={sub}
                    onChange={(key) => update({ sub: key })}
                />
            )}

            {tables.map(([name, table, rows]) => (
                <DetailTable key={`${entity.number}-${name}`} name={`${entity.number}-${name}`} table={table} rows={rows} />
            ))}
        </div>
    );
}
