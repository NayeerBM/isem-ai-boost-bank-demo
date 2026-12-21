import { Fragment, useState } from "react";
import { Button, Popover, Tooltip } from "antd";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";
import {
    BellIcon,
    ChevronDownIcon,
    MessageIcon,
    SidebarCollapseIcon,
} from "../assets/SVGIcon/SVGLogo";
import { KYC_SCREENING_PATH } from "../routePaths";
import Chatbot from "./Chatbot/Chatbot";
import MoreMenu from "./HeaderMenus/MoreMenu";
import UserMenu from "./HeaderMenus/UserMenu";
import { findGroup, MENU } from "./menuData";
import "./AppLayout.scss";

// Active group (holds the current page): dark row, red icon, as in Figma.
const ICON_COLOR = "#7F7F7F";
const ACTIVE_ICON_COLOR = "#AA263C";

function SidebarGroup({ group, active, open, currentPath, onToggle }) {
    const { label, Icon, children, chevron = true } = group;
    const listId = `sidebar-${label.toLowerCase().replace(/\s+/g, "-")}`;

    return (
        <li>
            <Button
                type="text"
                className={`sidebar-item${active ? " sidebar-item-active" : ""}`}
                aria-expanded={open}
                aria-controls={listId}
                onClick={onToggle}
            >
                <span className="sidebar-item-label">
                    <Icon color={active ? ACTIVE_ICON_COLOR : ICON_COLOR} />
                    {label}
                </span>
                {chevron && (
                    <ChevronDownIcon
                        color={active ? "#FFFFFF" : ICON_COLOR}
                        className={`sidebar-chevron${open ? " sidebar-chevron-open" : ""}`}
                    />
                )}
            </Button>

            {open && (
                <ul id={listId} className="sidebar-sublist">
                    {children.map((child) => {
                        const current = child.path === currentPath;
                        return (
                            <li key={child.path}>
                                <Link
                                    to={child.path}
                                    className={`sidebar-subitem${current ? " sidebar-subitem-active" : ""}`}
                                    aria-current={current ? "page" : undefined}
                                >
                                    {child.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}
        </li>
    );
}

// Collapsed sidebar (Figma "navbar_collapsed"): icons only. Like devtest,
// hovering an icon shows its pages; Figma has no frame for that list, so it
// uses the popover card of the header menus.
function SidebarIconGroup({ group, currentPath }) {
    const { label, Icon, children } = group;

    const pages = (
        <div className="sidebar-flyout-body">
            <span className="sidebar-flyout-title">{label}</span>
            <ul className="sidebar-flyout-list">
                {children.map((child) => {
                    const current = child.path === currentPath;
                    return (
                        <li key={child.path}>
                            <Link
                                to={child.path}
                                className={`sidebar-subitem${current ? " sidebar-subitem-active" : ""}`}
                                aria-current={current ? "page" : undefined}
                            >
                                {child.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );

    return (
        <li>
            <Popover
                trigger={["hover", "click"]}
                placement="rightTop"
                overlayClassName="sidebar-flyout"
                content={pages}
            >
                <Button type="text" className="sidebar-icon-item" aria-label={label}>
                    <Icon color={ICON_COLOR} />
                </Button>
            </Popover>
        </li>
    );
}

// Like devtest, one group is open at a time: opening a group closes the other,
// and moving to another page opens that page's group again.
function Sidebar({ currentPath, collapsed, onCollapsedChange }) {
    const activeGroup = findGroup(currentPath)?.label ?? null;
    const [toggled, setToggled] = useState({ path: currentPath, group: activeGroup });
    const openGroup = toggled.path === currentPath ? toggled.group : activeGroup;

    return (
        <nav className={`sidebar${collapsed ? " sidebar-collapsed" : ""}`} aria-label="Main navigation">
            <ul className="sidebar-list">
                {MENU.map((group) => {
                    if (collapsed) {
                        return <SidebarIconGroup key={group.label} group={group} currentPath={currentPath} />;
                    }
                    const open = group.label === openGroup;
                    return (
                        <SidebarGroup
                            key={group.label}
                            group={group}
                            active={group.label === activeGroup}
                            open={open}
                            currentPath={currentPath}
                            onToggle={() => setToggled({ path: currentPath, group: open ? null : group.label })}
                        />
                    );
                })}
            </ul>

            {/* Figma: shown only while the pointer is on the sidebar. */}
            <Button
                type="text"
                className="sidebar-toggle"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                aria-expanded={!collapsed}
                onClick={() => onCollapsedChange(!collapsed)}
            >
                <SidebarCollapseIcon className="sidebar-toggle-icon" />
                {!collapsed && <span>Collapse</span>}
            </Button>
        </nav>
    );
}

function Header({ homePath, currentPath, chatOpen, onChatToggle }) {
    return (
        <header className="app-header">
            <Link className="app-header-logo" to={homePath} aria-label="iSEM.ai home">
                <img src={logo} alt="iSEM.ai" width={114.66} height={18} />
            </Link>

            <div className="app-header-actions">
                {/* Tooltips under the icons, as devtest names them. */}
                <Tooltip title="Notification" placement="bottom">
                    <Button type="text" className="header-icon" aria-label="Notifications">
                        <BellIcon />
                        <span className="header-dot" />
                    </Button>
                </Tooltip>
                <Tooltip title="Messenger" placement="bottom">
                    <Button
                        type="text"
                        className="header-icon"
                        aria-label="AI chat"
                        aria-expanded={chatOpen}
                        onClick={onChatToggle}
                    >
                        <MessageIcon />
                        <span className="header-ai">AI</span>
                        <span className="header-dot header-dot-chat" />
                    </Button>
                </Tooltip>
                <MoreMenu currentPath={currentPath} />
                <UserMenu />
            </div>
        </header>
    );
}

export default function AppLayout({ currentRoute, children }) {
    const [collapsed, setCollapsed] = useState(false);
    const [chatOpen, setChatOpen] = useState(false);

    return (
        <div className="app-layout">
            <Header
                homePath={KYC_SCREENING_PATH}
                currentPath={currentRoute.path}
                chatOpen={chatOpen}
                onChatToggle={() => setChatOpen((open) => !open)}
            />
            {chatOpen && <Chatbot onClose={() => setChatOpen(false)} />}

            <div className="app-layout-body">
                <Sidebar
                    currentPath={currentRoute.menuPath}
                    collapsed={collapsed}
                    onCollapsedChange={setCollapsed}
                />
                <main className={`app-layout-content${collapsed ? " app-layout-content-wide" : ""}`}>
                    <nav className="breadcrumb" aria-label="Breadcrumb">
                        {currentRoute.crumbs.slice(0, -1).map(({ label, path }) => (
                            <Fragment key={path}>
                                <Link className="breadcrumb-link" to={path}>{label}</Link>
                                {" > "}
                            </Fragment>
                        ))}
                        <span className="breadcrumb-current" aria-current="page">
                            {currentRoute.crumbs[currentRoute.crumbs.length - 1]}
                        </span>
                    </nav>
                    {children}
                </main>
            </div>
        </div>
    );
}
