import { Button, Divider, Dropdown, message, Tooltip } from "antd";
import { useNavigate } from "react-router-dom";
import {
    CaseApproveIcon,
    CaseExportIcon,
    CaseExposureIcon,
    CaseMoreIcon,
    CaseNewChatIcon,
    CaseNoteIcon,
    CaseReassignIcon,
    CaseReopenIcon,
    CaseReviewIcon,
    CaseReworkIcon,
    SidebarCollapseIcon,
} from "../../../assets/SVGIcon/SVGLogo";
import { KYC_SCREENING_PATH, MAINTENANCE_EXPOSURE_PATH } from "../../../routePaths";

const MORE = ["Manage Draft Report", "Manage EDD", "Manage Adverse Media"];

function RailButton({ tip, tone = "plain", children, ...props }) {
    return (
        <Tooltip title={tip} placement="left">
            <span>
                <Button type="text" className={`case-rail-button case-rail-${tone}`} aria-label={tip} {...props}>{children}</Button>
            </span>
        </Tooltip>
    );
}

export default function CaseRail({ closed, view, panelOpen, onAction, onView, onTogglePanel, onExport }) {
    const navigate = useNavigate();

    return (
        <nav className="case-rail" aria-label="Case actions">
            <RailButton tip="Case Decision" tone="primary" disabled={closed} onClick={() => onAction("Decision")}><CaseApproveIcon /></RailButton>
            <RailButton tip="Manage Exposure" tone="soft" onClick={() => navigate(MAINTENANCE_EXPOSURE_PATH)}><CaseExposureIcon /></RailButton>
            <RailButton tip="UBO Screening" tone="soft" onClick={() => navigate(KYC_SCREENING_PATH)}><strong>UBO</strong></RailButton>
            <Divider />
            <RailButton tip="Rework" tone="dark" disabled={closed} onClick={() => onAction("Rework")}><CaseReworkIcon /></RailButton>
            <RailButton tip="Reassign" tone="dark" disabled={closed} onClick={() => onAction("Reassign")}><CaseReassignIcon /></RailButton>
            <RailButton tip="Reopen" tone="dark" disabled={!closed} onClick={() => onAction("Reopen")}><CaseReopenIcon /></RailButton>
            <RailButton tip="Review" tone="dark" disabled={!closed} onClick={() => onAction("Review")}><CaseReviewIcon /></RailButton>
            <RailButton tip="New Chat" onClick={() => message.info("Open Messenger in the header to start a chat.")}><CaseNewChatIcon /></RailButton>
            <Divider />
            <Dropdown
                placement="bottomRight"
                overlayClassName="case-more-menu"
                menu={{ items: MORE.map((label) => ({ key: label, label })), onClick: ({ key }) => message.info(`${key} is not available yet.`) }}
            >
                <Button type="text" className="case-rail-button case-rail-plain" aria-label="More"><CaseMoreIcon /></Button>
            </Dropdown>
            <RailButton tip="Activity Logs" aria-pressed={view === "logs"} onClick={() => onView("logs")}><CaseNoteIcon /></RailButton>
            <RailButton tip="Files" aria-pressed={view === "files"} onClick={() => onView("files")}><CaseNoteIcon /></RailButton>
            <RailButton tip="Export" onClick={onExport}><CaseExportIcon /></RailButton>
            <RailButton tip={panelOpen ? "Hide Panel" : "Show Panel"} tone="toggle" onClick={onTogglePanel}><SidebarCollapseIcon /></RailButton>
        </nav>
    );
}
