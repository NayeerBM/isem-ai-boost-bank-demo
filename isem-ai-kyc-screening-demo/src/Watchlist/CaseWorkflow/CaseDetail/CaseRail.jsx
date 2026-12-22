import { Button, Divider, Dropdown, message, Tooltip } from "antd";
import {
    ApartmentOutlined,
    AppstoreOutlined,
    CheckOutlined,
    FileExclamationOutlined,
    FileSearchOutlined,
    FileTextOutlined,
    FolderOpenOutlined,
    FormOutlined,
    MessageOutlined,
    SettingOutlined,
    UploadOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { SidebarCollapseIcon } from "../../../assets/SVGIcon/SVGLogo";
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
            <RailButton tip="Case Decision" tone="primary" disabled={closed} onClick={() => onAction("Decision")}><CheckOutlined /></RailButton>
            <RailButton tip="Manage Exposure" tone="soft" onClick={() => navigate(MAINTENANCE_EXPOSURE_PATH)}><FileExclamationOutlined /></RailButton>
            <RailButton tip="UBO Screening" tone="soft" onClick={() => navigate(KYC_SCREENING_PATH)}><strong>UBO</strong></RailButton>
            <Divider />
            <RailButton tip="Rework" tone="dark" disabled={closed} onClick={() => onAction("Rework")}><SettingOutlined /></RailButton>
            <RailButton tip="Reassign" tone="dark" disabled={closed} onClick={() => onAction("Reassign")}><ApartmentOutlined /></RailButton>
            <RailButton tip="Reopen" tone="dark" disabled={!closed} onClick={() => onAction("Reopen")}><FolderOpenOutlined /></RailButton>
            <RailButton tip="Review" tone="dark" disabled={!closed} onClick={() => onAction("Review")}><FormOutlined /></RailButton>
            <RailButton tip="New Chat" onClick={() => message.info("Open Messenger in the header to start a chat.")}><MessageOutlined /></RailButton>
            <Divider />
            <Dropdown
                placement="bottomRight"
                overlayClassName="case-more-menu"
                menu={{ items: MORE.map((label) => ({ key: label, label })), onClick: ({ key }) => message.info(`${key} is not available yet.`) }}
            >
                <Button type="text" className="case-rail-button case-rail-plain" aria-label="More"><AppstoreOutlined /></Button>
            </Dropdown>
            <RailButton tip="Activity Logs" aria-pressed={view === "logs"} onClick={() => onView("logs")}><FileSearchOutlined /></RailButton>
            <RailButton tip="Files" aria-pressed={view === "files"} onClick={() => onView("files")}><FileTextOutlined /></RailButton>
            <RailButton tip="Export" onClick={onExport}><UploadOutlined /></RailButton>
            <RailButton tip={panelOpen ? "Hide Panel" : "Show Panel"} tone="toggle" onClick={onTogglePanel}><SidebarCollapseIcon /></RailButton>
        </nav>
    );
}
