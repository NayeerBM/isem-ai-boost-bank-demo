import { useMemo, useState } from "react";
import { Tag, Tooltip } from "antd";
import ActionButton from "../../../components/ActionButton/ActionButton";
import SegmentTabs from "../../../components/SegmentTabs/SegmentTabs";
import RecordTable from "../../../components/RecordTable/RecordTable";
import MatchDetailModal from "../../Maintenance/Exposure/MatchDetailModal";
import { CaseDetailsModal, HeadlineModal } from "./CaseModals";
import HistoryChart from "./HistoryChart";
import { FileDownloadIcon, InfoCircleIcon, ViewIcon } from "../../../assets/icons/SVGLogo";
import { downloadFile } from "../../../utils/downloadFile";
import { chipColumn, column, stackedColumn } from "../../../utils/tableColumns";
import { getMatches } from "../../Maintenance/maintenanceData";
import { getAdverseMedia, getHistory, getKyc, getModuleCases, getRedFlagRows, KYC_TABS } from "../caseWorkflowData";

const tag = (value) => <Tag className={`case-tag case-tag-${value.toLowerCase().replace(" ", "-")}`}>{value}</Tag>;

const FLAG_COLUMNS = [
    column("caseId", "Case ID", 100),
    column("redFlagId", "Red Flag ID", 100),
    column("ruleCategory", "Rule Category", 120),
    column("ruleType", "Rule Type", 100),
    stackedColumn("scenario", "description", "Scenario Type", "Scenario Description", 140),
    column("osDays", "OS Days", 140),
    column("createdDate", "Created Date", 114),
];

const MATCH_COLUMNS = [
    stackedColumn("source", "entityId", "Info Source", "Entity ID", 120),
    chipColumn("nameMatch", "Name Match", 111),
    chipColumn("faceMatch", "Face Match", 110),
    column("findings", "Findings", 112, { ellipsis: true }),
    stackedColumn("name", "idReference", "Name", "ID Reference", 110),
    column("birthDate", "Date of Birth", 111),
    stackedColumn("entityType", "gender", "Entity Type", "Gender", 100),
    column("country", "Country", 110),
    column("category", "Category", 110),
];

const HISTORY_COLUMNS = [
    column("masterCaseId", "Master Case ID", 148),
    column("caseId", "Case ID", 110),
    column("status", "Case Status", 120),
    column("subStatus", "Sub Status", 138, { ellipsis: true }),
    column("createdDate", "Created Date", 130),
    column("completedDate", "Completed Date", 128),
];

const MODULE_COLUMNS = [
    column("module", "Module", 130, { render: tag }),
    stackedColumn("caseId", "createdDate", "Case ID", "Created Date", 110),
    stackedColumn("masterNo", "clientNo", "Master No.", "Client No.", 110),
    column("name", "Full Name", 110, { ellipsis: true }),
    stackedColumn("status", "subStatus", "Case Status", "Sub Status", 110),
    column("osDays", "OS Days", 94),
    stackedColumn("assignee", "level", "Assignee", "Case Level", 110),
];

const MEDIA_COLUMNS = [
    column("matchId", "Match ID", 194),
    column("matchDate", "Match Date", 193),
    column("total", "Total Result", 193),
    {
        key: "status",
        label: "Status",
        title: (
            <>
                Status
                {" "}
                <Tooltip title="URL expires 90 days post-screening. Export important information locally.">
                    <InfoCircleIcon />
                </Tooltip>
            </>
        ),
        width: 194,
        render: tag,
    },
];

const HISTORY_TABS = [
    { key: "this", label: "This Module" },
    { key: "other", label: "Other Modules" },
];

function ViewButton({ label, onClick }) {
    return <ActionButton label={label} tip="View" onClick={onClick}><ViewIcon /></ActionButton>;
}

export function RedFlagsTab({ record }) {
    const rows = useMemo(() => getRedFlagRows(record), [record]);
    const [flag, setFlag] = useState(rows[0].key);
    const [viewed, setViewed] = useState(null);

    return (
        <>
            <RecordTable name="red flags" className="maintenance-table-tall" columns={FLAG_COLUMNS} rows={rows} selected={flag} onSelect={setFlag} />
            <RecordTable
                key={flag}
                name="match records"
                className="maintenance-table-tall"
                columns={MATCH_COLUMNS}
                rows={getMatches(flag)}
                scrollX={1084}
                action={(_, row) => <ViewButton label={`View ${row.entityId}`} onClick={() => setViewed(row)} />}
            />
            <MatchDetailModal row={viewed} onClose={() => setViewed(null)} />
        </>
    );
}

export function KycTab({ record }) {
    const [sub, setSub] = useState(KYC_TABS[0].key);
    const tab = KYC_TABS.find((item) => item.key === sub);
    const columns = tab.columns.map(([key, title]) => column(key, title, Math.floor(864 / tab.columns.length), { ellipsis: true }));

    return (
        <>
            <SegmentTabs className="case-sub-tabs" size="body" label="KYC" items={KYC_TABS} value={sub} onChange={setSub} />
            <RecordTable key={sub} name={tab.label} columns={columns} rows={getKyc(record, sub)} />
        </>
    );
}

export function CaseHistoryTab({ record }) {
    const [sub, setSub] = useState(HISTORY_TABS[0].key);
    const [viewed, setViewed] = useState(null);
    const other = sub === "other";
    const rows = useMemo(() => (other ? getModuleCases(record, "history") : getHistory(record)), [record, other]);

    return (
        <>
            <SegmentTabs className="case-sub-tabs" size="body" label="Case history" items={HISTORY_TABS} value={sub} onChange={setSub} />
            <HistoryChart rows={rows} />
            <RecordTable
                key={sub}
                name="case history"
                columns={other ? MODULE_COLUMNS : HISTORY_COLUMNS}
                rows={rows}
                action={(_, row) => <ViewButton label={`View ${row.caseId}`} onClick={() => setViewed(row)} />}
            />
            <CaseDetailsModal row={viewed} name={record.name} onClose={() => setViewed(null)} />
        </>
    );
}

export function AdverseMediaTab({ record }) {
    const [viewed, setViewed] = useState(null);

    return (
        <>
            <RecordTable
                name="adverse media"
                columns={MEDIA_COLUMNS}
                rows={getAdverseMedia(record)}
                action={(_, row) => (
                    <>
                        <ViewButton label={`View ${row.matchId}`} onClick={() => setViewed(row)} />
                        <ActionButton
                            label={`Download ${row.matchId}`}
                            tip="Download"
                            onClick={() => downloadFile(`${row.matchId}.csv`, `Match ID,Match Date,Total Result,Status\n${row.matchId},${row.matchDate},${row.total},${row.status}`)}
                        >
                            <FileDownloadIcon />
                        </ActionButton>
                    </>
                )}
            />
            <HeadlineModal match={viewed} onClose={() => setViewed(null)} />
        </>
    );
}

export function OngoingCasesTab({ record }) {
    const [viewed, setViewed] = useState(null);

    return (
        <>
            <RecordTable
                name="ongoing cases"
                columns={MODULE_COLUMNS}
                rows={getModuleCases(record, "ongoing")}
                action={(_, row) => <ViewButton label={`View ${row.caseId}`} onClick={() => setViewed(row)} />}
            />
            <CaseDetailsModal row={viewed} name={record.name} onClose={() => setViewed(null)} />
        </>
    );
}
