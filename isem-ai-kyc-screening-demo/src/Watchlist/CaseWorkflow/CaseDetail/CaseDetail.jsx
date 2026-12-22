import { useState } from "react";
import { Avatar, Button, Dropdown, Empty, message, Select, Switch, Tooltip } from "antd";
import { EddFormIcon, LiveArrowIcon, LiveWatcherIcon, OpenTabIcon, TimerIcon } from "../../../assets/SVGIcon/SVGLogo";
import { useSearchParams } from "react-router-dom";
import SegmentTabs from "../../../components/SegmentTabs";
import { downloadFile } from "../../../utils/downloadFile";
import { CURRENT_USER, findCase, SUB_STATUS, updateCase } from "../caseWorkflowData";
import { AssignModal, DecisionModal } from "./CaseModals";
import CasePanel from "./CasePanel";
import CaseRail from "./CaseRail";
import { AdverseMediaTab, CaseHistoryTab, KycTab, OngoingCasesTab, RedFlagsTab } from "./CaseTabs";
import "../../KycScreening/KycSearch/KycSearch.scss";
import "../../KycScreening/UboMatchSelection/UboMatchSelection.scss";
import "../../KycScreening/KycHistory/KycHistory.scss";
import "../../BatchScreening/BatchScreening.scss";
import "../../Maintenance/Maintenance.scss";
import "../CaseWorkflow.scss";
import "./CaseDetail.scss";

const TABS = [
    { key: "flags", label: "Red Flags", Tab: RedFlagsTab },
    { key: "kyc", label: "KYC", Tab: KycTab },
    { key: "history", label: "Case History", Tab: CaseHistoryTab },
    { key: "media", label: "Adverse Media", Tab: AdverseMediaTab },
    { key: "ongoing", label: "Ongoing Cases", Tab: OngoingCasesTab },
];
const WATCHERS = [
    [CURRENT_USER, "investigating"],
    ["abdullah", "viewing"],
    ["aisyah", "viewing"],
    ["kumar", "viewing"],
    ["hafiz", "viewing"],
    ["farah", "viewing"],
];
const DONE = {
    Rework: "Case status successfully updated",
    Reassign: "Case status successfully updated",
    Reopen: "Case status successfully reopen",
    Review: "Case successfully review",
};

function LiveWatcher() {
    return (
        <Dropdown
            trigger={["click"]}
            overlayClassName="case-watchers"
            menu={{
                items: WATCHERS.map(([user, state]) => ({
                    key: user,
                    icon: <Avatar size={24}>{user[0].toUpperCase()}</Avatar>,
                    label: `${user} is ${state}`,
                })),
            }}
        >
            <Button type="text" className="case-live">
                <span>
                    <LiveWatcherIcon />
                    {"5 users "}
                    <strong>viewing</strong>
                    {" & 1 user "}
                    <strong>investigating</strong>
                </span>
                <LiveArrowIcon />
            </Button>
        </Dropdown>
    );
}

function Info({ label, children }) {
    return (
        <div>
            <dt>{label}</dt>
            <dd>{children}</dd>
        </div>
    );
}

export default function CaseDetail() {
    const [params, setParams] = useSearchParams();
    const caseId = params.get("caseId");
    const tab = TABS.find((item) => item.key === params.get("tab")) ?? TABS[0];
    const [record, setRecord] = useState(() => findCase(caseId));
    const [compact, setCompact] = useState(false);
    const [panelOpen, setPanelOpen] = useState(true);
    const [view, setView] = useState("logs");
    const [action, setAction] = useState(null);

    if (!record) return <Empty className="case-missing" image={Empty.PRESENTED_IMAGE_SIMPLE} />;

    const save = (values) => {
        updateCase(caseId, values);
        setRecord(findCase(caseId));
    };

    const applyDecision = (decision, level) => {
        save({ status: decision === "Escalate" || level ? "In Progress" : "Closed", ...(level && { level }) });
    };

    const applyAssign = ({ assignee }) => {
        save({ ...(assignee && { assignee }), ...(action !== "Review" && { status: "In Progress" }) });
        message.success(DONE[action]);
        setAction(null);
    };

    const exportCase = () => {
        const fields = [["Case ID", record.caseId], ["Name", record.name], ["Case Status", record.status], ["Sub Status", record.subStatus], ["Assignee", record.assignee], ["Created Date", record.createdDate]];
        downloadFile(`${record.caseId}.csv`, fields.map((line) => line.join(",")).join("\n"));
    };

    return (
        <div className={`case-detail${panelOpen ? "" : " case-detail-wide"}`}>
            <LiveWatcher />

            <div className="case-name">
                <h1>{record.name}</h1>
                <Tooltip title={`Outstanding for ${record.osDays} day(s)`}><TimerIcon /></Tooltip>
                {record.edd && <Tooltip title="EDD Form"><span className="case-name-edd"><EddFormIcon /></span></Tooltip>}
            </div>

            {!compact && (
                <div className="case-cards">
                    <dl className="case-info">
                        <Info label="Case Status">{record.status}</Info>
                        <Info label="Client No.">{record.clientNo}</Info>
                        <Info label="Case ID">{record.caseId}</Info>
                        <Info label="Created Date">{record.createdDate}</Info>
                        <Info label="Sub Status">
                            <Select
                                className="case-sub-status"
                                aria-label="Sub status"
                                dropdownMatchSelectWidth={false}
                                disabled={record.status === "Closed"}
                                options={SUB_STATUS.map((value) => ({ value, label: value }))}
                                value={record.subStatus}
                                onChange={(subStatus) => {
                                    save({ subStatus });
                                    message.success("Updated case sub-status successfully.");
                                }}
                            />
                        </Info>
                        <Info label="Master No.">{record.masterNo}</Info>
                        <Info label="Master Case ID">{record.masterCaseId}</Info>
                        <Info label="Assignee">{record.assignee}</Info>
                    </dl>
                    <div className="case-edd">
                        <h3>EDD Status</h3>
                        <span className={record.edd ? "case-edd-done" : ""}>CASA</span>
                        <span>Loan</span>
                    </div>
                </div>
            )}

            <div className="case-compact">
                <Switch id="case-compact" size="small" checked={compact} onChange={setCompact} />
                <label htmlFor="case-compact">Hide general panels</label>
            </div>

            <div className="case-tabs">
                <SegmentTabs label="Case detail" items={TABS} value={tab.key} onChange={(key) => setParams({ caseId, tab: key }, { replace: true })} />
                <Tooltip title="Open in New Tab">
                    <Button type="text" aria-label="Open in new tab" onClick={() => window.open(window.location.href, "_blank", "noopener")}><OpenTabIcon /></Button>
                </Tooltip>
            </div>

            <tab.Tab key={tab.key} record={record} />

            <div className="case-side">
                {panelOpen && <CasePanel record={record} view={view} />}
                <CaseRail
                    closed={record.status === "Closed"}
                    view={view}
                    panelOpen={panelOpen}
                    onAction={setAction}
                    onView={(next) => {
                        setView(next);
                        setPanelOpen(true);
                    }}
                    onTogglePanel={() => setPanelOpen(!panelOpen)}
                    onExport={exportCase}
                />
            </div>

            <DecisionModal open={action === "Decision"} onApply={applyDecision} onClose={() => setAction(null)} />
            <AssignModal action={DONE[action] ? action : null} record={record} onApply={applyAssign} onClose={() => setAction(null)} />
        </div>
    );
}
