import { Button } from "antd";
import { InfoCircleIcon } from "../../assets/SVGIcon/SVGLogo";
import DataTable from "../../components/DataTable/DataTable";
import RecordTable from "../../components/RecordTable";
import { ANALYSIS_COLUMNS, CAPITAL_COLUMNS, fitColumns, PEOPLE_COLUMNS } from "./uboColumns";
import { CATEGORY_LABELS } from "./uboData";
import "../QuestnetScreening/ScreeningDetail/ScreeningDetail.scss";
import "./Ubo.scss";

export function InfoCard({ title, items, single }) {
    return (
        <section className="questnet-card">
            <h3 className="text-title questnet-card-title">{title}</h3>
            <dl className={`questnet-card-list${single ? " ubo-card-single" : ""}`}>
                {items.map(([label, value]) => (
                    <div key={label} className="questnet-card-row">
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}

function CorporateInfo({ record, documents, width }) {
    const company = documents.some((slug) => slug !== "business-profile");
    const business = documents.includes("business-profile");

    return (
        <>
            <InfoCard title="Master Information" items={company ? record.master : [record.master[0], record.master[3]]} />
            {company && (
                <>
                    <InfoCard title="Address Information" items={record.address} />
                    <DataTable
                        className="kyc-history-table batch-table maintenance-table maintenance-table-tall"
                        columns={fitColumns(CAPITAL_COLUMNS, width).map((column) => ({
                            ...column,
                            dataIndex: column.key,
                            sorter: (a, b) => a[column.key].localeCompare(b[column.key]),
                        }))}
                        dataSource={record.capital}
                        tableLayout="fixed"
                        pagination={false}
                    />
                </>
            )}
            {business && (
                <>
                    <InfoCard title="Business Information" items={record.business} />
                    <InfoCard title="Current Owner" items={record.owner} />
                </>
            )}
        </>
    );
}

function Financial({ record }) {
    return (
        <>
            <InfoCard title="Financial Information" items={record.financial} />
            <div className="ubo-card-pair">
                <InfoCard single title="Balance Sheet" items={record.balance} />
                <InfoCard single title="Income Statement" items={record.income} />
            </div>
        </>
    );
}

function Analysis({ record, width }) {
    return (
        <>
            <RecordTable
                name="analysis"
                className="maintenance-table-tall"
                columns={fitColumns(ANALYSIS_COLUMNS, width)}
                rows={record.analysis}
                scrollX={width}
            />
            <p className="ubo-note">
                Latest date of Return of Allotment (ROA): 06-08-2021
                <br />
                Latest date of Register of Member (ROM): 02-09-2021
            </p>
            <p className="ubo-note ubo-note-icon">
                <InfoCircleIcon />
                Information in this based on the latest Register of Member (ROM) submission. For public listed company is based on the latest Annual Return submission.
            </p>
        </>
    );
}

// One tab of the UBO documents; `width` is the table width of the page it sits on.
export default function UboSection({ tab, record, documents, width, onScreen }) {
    if (tab === "corporate") return <CorporateInfo record={record} documents={documents} width={width} />;
    if (tab === "financial") return <Financial record={record} />;
    if (tab === "analysis") return <Analysis record={record} width={width} />;
    return (
        <RecordTable
            key={tab}
            name={CATEGORY_LABELS[tab]}
            className="maintenance-table-tall"
            columns={fitColumns(PEOPLE_COLUMNS[tab], width)}
            rows={record[tab]}
            scrollX={width}
            extra={onScreen && <Button type="text" className="toolbar-pill" onClick={onScreen}>Perform Screening</Button>}
        />
    );
}
