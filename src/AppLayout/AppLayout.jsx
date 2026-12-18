import { useState } from "react";
import { Button } from "antd";
import logo from "../assets/images/logo.png";
import {
    AppsIcon,
    BellIcon,
    ChevronDownIcon,
    MessageIcon,
    UserMenuChevronIcon,
} from "../assets/SVGIcon/SVGLogo";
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
                                <a
                                    href={child.path}
                                    className={`sidebar-subitem${current ? " sidebar-subitem-active" : ""}`}
                                    aria-current={current ? "page" : undefined}
                                >
                                    {child.label}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            )}
        </li>
    );
}

// Like devtest, one group is open at a time: opening a group closes the other,
// and moving to another page opens that page's group again.
function Sidebar({ currentPath }) {
    const activeGroup = findGroup(currentPath)?.label ?? null;
    const [toggled, setToggled] = useState({ path: currentPath, group: activeGroup });
    const openGroup = toggled.path === currentPath ? toggled.group : activeGroup;

    return (
        <nav className="sidebar" aria-label="Main navigation">
            <ul className="sidebar-list">
                {MENU.map((group) => {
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
        </nav>
    );
}

function Header({ homePath }) {
    return (
        <header className="app-header">
            <a className="app-header-logo" href={homePath} aria-label="iSEM.ai home">
                <img src={logo} alt="iSEM.ai" width={114.66} height={18} />
            </a>

            <div className="app-header-actions">
                <Button type="text" className="header-icon" aria-label="Notifications">
                    <BellIcon />
                    <span className="header-dot" />
                </Button>
                <Button type="text" className="header-icon" aria-label="AI chat">
                    <MessageIcon />
                    <span className="header-ai">AI</span>
                    <span className="header-dot header-dot-chat" />
                </Button>
                <Button type="text" className="header-icon" aria-label="More apps">
                    <AppsIcon />
                </Button>
                <Button type="text" className="header-user" aria-label="User menu">
                    <span className="header-avatar">CO</span>
                    <UserMenuChevronIcon />
                </Button>
            </div>
        </header>
    );
}

export default function AppLayout({ currentRoute, children }) {
    return (
        <div className="app-layout">
            <Header homePath={currentRoute.menuPath} />

            <div className="app-layout-body">
                <Sidebar currentPath={currentRoute.menuPath} />
                <main className="app-layout-content">
                    <nav className="breadcrumb" aria-label="Breadcrumb">
                        {currentRoute.crumbs.slice(0, -1).map((crumb) => `${crumb} > `).join("")}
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
