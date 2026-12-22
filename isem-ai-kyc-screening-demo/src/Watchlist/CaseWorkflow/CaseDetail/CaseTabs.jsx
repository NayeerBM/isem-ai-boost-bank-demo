import { useMemo, useState } from "react";
import { Tag, Tooltip } from "antd";
import { EyeOutlined, InfoCircleOutlined } from "@ant-design/icons";
import { FileDownloadIcon } from "../../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../../components/ActionButton";
import MatchChip from "../../../components/MatchChip";
import SegmentTabs from "../../../components/SegmentTabs";
import StackedTitle from "../../../components/StackedTitle";
import { downloadFile } from "../../../utils/downloadFile";
import MatchDetailModal from "../../Maintenance/Exposure/MatchDetailModal";
import { getMatches } from "../../Maintenance/maintenanceData";
import { getAdverseMedia, getHistory, getKyc, getModuleCases, getRedFlagRows, KYC_TABS } from "../caseWorkflowData";
import CaseTable from "./CaseTable";
import { CaseDetailsModal, HeadlineModal } from "./CaseModals";
import HistoryChart from "./HistoryChart";

const stacked = (key, small, top, bottom, width) => ({
    key,
    label: top,
    title: <StackedTitle top={top} bottom={bottom} />,
    width,
    render: (value, row) => <StackedTitle top={value} bottom={row[small]} />,
});
const chip = (value) => <MatchChip value={value} />;
const tag = (value) => <Tag className={`case-tag case-tag-${value.toLowerCase().replace(" ", "-")}`}>{value}</Tag>;

const FLAG_COLUMNS = [
    { key: "caseId", title: "Case ID", width: 100 },
    { key: "redFlagId", title: "Red Flag ID", width: 100 },
    { key: "ruleCategory", title: "Rule Category", width: 120 },
    { key: "ruleType", title: "Rule Type", width: 100 },
    stacked("scenario", "description", "Scenario Type", "Scenario Description", 140),
    { key: "osDays", title: "OS Days", width: 140 },
    { key: "createdDate", title: "Created Date", width: 114 },
];

const MATCH_COLUMNS = [
    stacked("source", "entityId", "Info Source", "Entity ID", 120),
    { key: "nameMatch", title: "Name Match", width: 111, render: chip },
    { key: "faceMatch", title: "Face Match", width: 110, render: chip },
    { key: "findings", title: "Findings", width: 112, ellipsis: true },
    stacked("name", "idReference", "Name", "ID Reference", 110),
    { key: "birthDate", title: "Date of Birth", width: 111 },
    stacked("entityType", "gender", "Entity Type", "Gender", 100),
    { key: "country", title: "Country", width: 110 },
    { key: "category", title: "Category", width: 110 },
];

const HISTORY_COLUMNS = [
    { key: "masterCaseId", title: "Master Case ID", width: 148 },
    { key: "caseId", title: "Case ID", width: 110 },
    { key: "status", title: "Case Status", width: 120 },
    { key: "subStatus", title: "Sub Status", width: 138, ellipsis: true },
    { key: "createdDate", title: "Created Date", width: 130 },
    { key: "completedDate", title: "Completed Date", width: 128 },
];

const MODULE_COLUMNS = [
    { key: "module", title: "Module", width: 130, render: tag },
    stacked("caseId", "createdDate", "Case ID", "Created Date", 110),
    stacked("masterNo", "clientNo", "Master No.", "Client No.", 110),
    { key: "name", title: "Full Name", width: 110, ellipsis: true },
    stacked("status", "subStatus", "Case Status", "Sub Status", 110),
    { key: "osDays", title: "OS Days", width: 94 },
    stacked("assignee", "level", "Assignee", "Case Level", 110),
];

const MEDIA_COLUMNS = [
    { key: "matchId", title: "Match ID", width: 194 },
    { key: "matchDate", title: "Match Date", width: 193 },
    { key: "total", title: "Total Result", width: 193 },
    {
        key: "status",
        label: "Status",
        title: (
            <>
                Status
                {" "}
                <Tooltip title="URL expires 90 days post-screening. Export important information locally.">
                    <InfoCircleOutlined />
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
    return <ActionButton label={label} tip="View" onClick={onClick}><EyeOutlined /></ActionButton>;
}

export function RedFlagsTab({ record }) {
    const rows = useMemo(() => getRedFlagRows(record), [record]);
    const [flag, setFlag] = useState(rows[0].key);
    const [viewed, setViewed] = useState(null);

    return (
        <>
            <CaseTable name="red flags" className="maintenance-table-tall" columns={FLAG_COLUMNS} rows={rows} selected={flag} onSelect={setFlag} />
            <CaseTable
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
    const columns = tab.columns.map(([key, title]) => ({ key, title, width: Math.floor(864 / tab.columns.length), ellipsis: true }));

    return (
        <>
            <SegmentTabs className="case-sub-tabs" size="body" label="KYC" items={KYC_TABS} value={sub} onChange={setSub} />
            <CaseTable key={sub} name={tab.label} columns={columns} rows={getKyc(record, sub)} />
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
            <CaseTable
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
            <CaseTable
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
            <CaseTable
                name="ongoing cases"
                columns={MODULE_COLUMNS}
                rows={getModuleCases(record, "ongoing")}
                action={(_, row) => <ViewButton label={`View ${row.caseId}`} onClick={() => setViewed(row)} />}
            />
            <CaseDetailsModal row={viewed} name={record.name} onClose={() => setViewed(null)} />
        </>
    );
}
