import { useState } from "react";
import { Button } from "antd";
import logo from "../assets/images/logo.png";
import {
    AlertCircleIcon,
    AppsIcon,
    ArchiveIcon,
    BellIcon,
    BriefcaseIcon,
    CardIcon,
    ChevronDownIcon,
    ClipboardListIcon,
    EyeIcon,
    FolderIcon,
    HomeIcon,
    MessageIcon,
    TxMonitoringIcon,
    UserMenuChevronIcon,
} from "../assets/SVGIcon/SVGLogo";
import { KYC_SCREENING_PATH } from "../routePaths";
import "./AppLayout.scss";

// Sidebar entries in Figma order. Only entries with a `path` are built.
const MENU = [
    { label: "Dashboard", Icon: HomeIcon },
    { label: "Portfolio", Icon: BriefcaseIcon, expandable: true },
    { label: "Onboard", Icon: ArchiveIcon, expandable: true },
    { label: "Client Profile", Icon: FolderIcon, expandable: true },
    {
        label: "Watchlist",
        Icon: AlertCircleIcon,
        expandable: true,
        children: [
            { label: "Case Workflow" },
            { label: "KYC Screening", path: KYC_SCREENING_PATH },
            { label: "Internal Upload" },
            { label: "Batch Screening" },
            { label: "Questnet Screening" },
            { label: "Maintenance" },
        ],
    },
    { label: "Tx Monitoring", Icon: TxMonitoringIcon, expandable: true },
    { label: "Tx Screening", Icon: CardIcon, expandable: true },
    { label: "Fraud", Icon: EyeIcon, expandable: true },
    { label: "Reports", Icon: ClipboardListIcon, expandable: true },
];

function SidebarGroup({ item, currentPath }) {
    const { label, Icon, children } = item;
    const [open, setOpen] = useState(true);
    const listId = `sidebar-${label.toLowerCase()}`;

    return (
        <li>
            <Button
                type="text"
                className="sidebar-item sidebar-item-active"
                aria-expanded={open}
                aria-controls={listId}
                onClick={() => setOpen((value) => !value)}
            >
                <span className="sidebar-item-label">
                    <Icon />
                    {label}
                </span>
                <ChevronDownIcon
                    color="#FFFFFF"
                    className={`sidebar-chevron${open ? " sidebar-chevron-open" : ""}`}
                />
            </Button>

            {open && (
                <ul id={listId} className="sidebar-sublist">
                    {children.map((child) => {
                        const active = child.path === currentPath;
                        return (
                            <li key={child.label}>
                                {child.path
                                    ? (
                                            <a
                                                href={child.path}
                                                className={`sidebar-subitem${active ? " sidebar-subitem-active" : ""}`}
                                                aria-current={active ? "page" : undefined}
                                            >
                                                {child.label}
                                            </a>
                                        )
                                    : (
                                            <span className="sidebar-subitem">
                                                {child.label}
                                            </span>
                                        )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </li>
    );
}

function Sidebar({ currentPath }) {
    return (
        <nav className="sidebar" aria-label="Main navigation">
            <ul className="sidebar-list">
                {MENU.map((item) => {
                    if (item.children?.some((child) => child.path === currentPath)) {
                        return (
                            <SidebarGroup
                                key={item.label}
                                item={item}
                                currentPath={currentPath}
                            />
                        );
                    }
                    const { label, Icon, expandable } = item;
                    // Not built yet: shown like Figma, not clickable.
                    return (
                        <li key={label}>
                            <div className="sidebar-item">
                                <span className="sidebar-item-label">
                                    <Icon />
                                    {label}
                                </span>
                                {expandable && (
                                    <ChevronDownIcon className="sidebar-chevron" />
                                )}
                            </div>
                        </li>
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
