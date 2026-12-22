import { Layout, Menu, message, Button, Tooltip } from "antd";
import { useNavigate } from "react-router-dom";
import {
    CaseActivityIcon,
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

const item = (key, tone, icon, disabled = false) => ({
    key,
    label: key,
    disabled,
    icon: <span className={`case-rail-icon case-rail-${tone}`}>{icon}</span>,
});

export default function CaseRail({ closed, isCompany, view, collapsed, onCollapsedChange, onAction, onView, onExport }) {
    const navigate = useNavigate();

    const items = [
        item("Case Decision", "primary", <CaseApproveIcon />, closed),
        item("Manage Exposure", "soft", <CaseExposureIcon />),
        item("UBO Screening", "soft", <strong>UBO</strong>),
        { type: "divider" },
        item("Rework", "dark", <CaseReworkIcon />, closed),
        item("Reassign", "dark", <CaseReassignIcon />, closed),
        item("Reopen", "dark", <CaseReopenIcon />, !closed),
        item("Review", "dark", <CaseReviewIcon />, !closed),
        item("New Chat", "plain", <CaseNewChatIcon />),
        { type: "divider" },
        {
            ...item("More", "plain", <CaseMoreIcon />),
            popupClassName: "case-more-menu",
            children: MORE.map((label) => ({ key: label, label })),
        },
        item("Activity Logs", "plain", <CaseActivityIcon />),
        item("Files", "plain", <CaseNoteIcon />),
        item("Export", "plain", <CaseExportIcon />),
    ];

    const actions = {
        "Case Decision": () => onAction("Decision"),
        "Manage Exposure": () => navigate(MAINTENANCE_EXPOSURE_PATH),
        "UBO Screening": () => (isCompany ? onAction("UBO") : navigate(KYC_SCREENING_PATH)),
        "New Chat": () => message.info("Open Messenger in the header to start a chat."),
        "Activity Logs": () => onView("logs"),
        "Files": () => onView("files"),
        "Export": onExport,
    };

    const click = ({ key }) => {
        if (actions[key]) actions[key]();
        else if (MORE.includes(key)) message.info(`${key} is not available yet.`);
        else onAction(key);
    };

    const toggle = (
        <Button type="text" className="case-rail-toggle" aria-label={collapsed ? "Expand" : "Collapse"} onClick={() => onCollapsedChange(!collapsed)}>
            <SidebarCollapseIcon />
            {!collapsed && <span>Collapse</span>}
        </Button>
    );

    return (
        <Layout.Sider className="case-rail" theme="light" width={200} collapsedWidth={76} collapsed={collapsed} trigger={null}>
            <Menu
                mode="inline"
                items={items}
                inlineIndent={20}
                selectedKeys={[view === "files" ? "Files" : "Activity Logs"]}
                onClick={click}
                aria-label="Case actions"
            />
            {collapsed ? <Tooltip title="Expand" placement="left">{toggle}</Tooltip> : toggle}
        </Layout.Sider>
    );
}
