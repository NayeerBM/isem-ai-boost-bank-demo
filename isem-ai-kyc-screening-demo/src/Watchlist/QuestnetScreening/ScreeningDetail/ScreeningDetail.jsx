import { useMemo, useState } from "react";
import { Button, Empty, Input, Table, Tooltip } from "antd";
import { useSearchParams } from "react-router-dom";
import { SearchIcon } from "../../../assets/SVGIcon/SVGLogo";
import LinkButton from "../../../components/LinkButton";
import useLoading from "../../../hooks/useLoading";
import { QUESTNET_SCREENING_PATH } from "../../../routePaths";
import { applyFilter } from "../../../utils/applyFilter";
import FilterPopover from "../../KycScreening/FilterPopover/FilterPopover";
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

// Screening Detail (Figma V2.1.0, four frames 83247:267224 / 267334 / 267446 /
// 267619): search record chips, Company Details card, four tabs, then the
// tables of the open tab, each with its own search and filter.

const DATE = /^(\d{2})-(\d{2})-(\d{4})$/;

// Sorts dd-mm-yyyy dates by date, "1,234" amounts by value, the rest as text.
function compare(a = "", b = "") {
    const [da, db] = [DATE.exec(a), DATE.exec(b)];
    if (da && db) return `${da[3]}${da[2]}${da[1]}`.localeCompare(`${db[3]}${db[2]}${db[1]}`);
    const [na, nb] = [Number(String(a).replace(/,/g, "")), Number(String(b).replace(/,/g, ""))];
    if (!Number.isNaN(na) && !Number.isNaN(nb) && a !== "-" && b !== "-") return na - nb;
    return String(a).localeCompare(String(b));
}

// Columns as [key, title, width]. Figma only draws Former Name and Auditor of
// the two-column sub tabs; the others use the same layout with their own titles.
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
        filterKeys: ["structure", "currency"],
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
        filterKeys: ["charge", "satisfiedType"],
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

// A Figma tab bar: the grey 40px strip with 36px chips (kyc-segment).
function SegmentTabs({ label, items, value, onChange, className }) {
    return (
        <div className={`kyc-segment ${className}`} role="tablist" aria-label={label}>
            {items.map((item) => {
                const active = item.key === value;
                return (
                    <Button
                        key={item.key}
                        type="text"
                        role="tab"
                        aria-selected={active}
                        className={`kyc-segment-item${active ? " kyc-segment-item-active" : ""}`}
                        onClick={() => onChange(item.key)}
                    >
                        {item.label}
                    </Button>
                );
            })}
        </div>
    );
}

// Search + filter (right aligned), then the table; no pagination in Figma.
function DetailTable({ name, table, rows }) {
    const [query, setQuery] = useState("");
    const [hidden, setHidden] = useState({});
    // antd Spin while the tab's rows "load" (devtest).
    const loading = useLoading(name);
    const keys = table.columns.map(([key]) => key);

    const filterGroups = useMemo(() => (table.filterKeys ?? [table.columns[0][0]]).map((key) => ({
        key,
        label: table.columns.find(([column]) => column === key)[1],
        options: [...new Set(rows.map((row) => row[key]))].sort(),
    })), [rows, table]);

    const shown = useMemo(() => {
        const search = query.trim().toLowerCase();
        return applyFilter(rows, hidden).filter((row) =>
            keys.some((key) => String(row[key]).toLowerCase().includes(search)));
    }, [rows, hidden, query, keys]);

    const columns = table.columns.map(([key, title, width]) => ({
        key,
        dataIndex: key,
        title,
        width,
        sorter: (a, b) => compare(a[key], b[key]),
        ellipsis: { showTitle: false },
        render: (value) => <Tooltip title={value} placement="topLeft">{value}</Tooltip>,
    }));

    return (
        <section className="questnet-table-block">
            <div className="kyc-history-actions questnet-table-actions">
                <Input
                    className="kyc-history-search"
                    placeholder="Search"
                    aria-label={`Search ${table.columns[0][1]}`}
                    prefix={<SearchIcon />}
                    allowClear
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />
                <FilterPopover label={`Filter ${table.columns[0][1]}`} groups={filterGroups} hidden={hidden} onChange={setHidden} />
            </div>
            <Table
                className="kyc-history-table questnet-detail-table"
                loading={loading}
                columns={columns}
                dataSource={shown}
                tableLayout="fixed"
                pagination={false}
                locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No record" /> }}
            />
        </section>
    );
}

function pick(value, items) {
    return items.some((item) => item.key === value) ? value : items[0].key;
}

export default function ScreeningDetail() {
    // ?orderId=…&entity=1&tab=related&sub=officer: tabs live in the URL, so
    // Back and a copied link keep them.
    const [params, setParams] = useSearchParams();
    const order = findScreening(params.get("orderId"));
    const entityIndex = Math.min(Number(params.get("entity")) || 0, (order?.entities.length ?? 1) - 1);
    const tab = pick(params.get("tab"), DETAIL_TABS);
    const subTabs = tab === "more" ? MORE_TABS : RELATED_TABS;
    const sub = pick(params.get("sub"), subTabs);
    const entity = order?.entities[entityIndex];
    // Seeded, so building it on each render gives the same record.
    const record = entity ? getCompanyRecord(entity) : null;

    if (!order) {
        return (
            <div className="questnet-detail questnet-detail-missing">
                <Empty description="Screening order not found">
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
                        // With two companies, the chips pick whose details are shown.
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
