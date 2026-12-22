import { useLayoutEffect, useRef, useState } from "react";
import { Badge, Breadcrumb, Button, Layout, Menu, Tooltip } from "antd";
import { Link, useLocation } from "react-router-dom";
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

const ICON_COLOR = "#7F7F7F";
const ACTIVE_ICON_COLOR = "#AA263C";

// Built on antd Layout.Sider + Menu like devtest, so it moves the same way:
// the width eases over 0.2s, labels fade, groups slide open, and when
// collapsed each icon opens its pages in a popup.
function Sidebar({ currentPath, collapsed, onCollapsedChange }) {
    const activeGroup = findGroup(currentPath)?.label ?? null;
    const [opened, setOpened] = useState(null);
    const defaultKeys = !collapsed && activeGroup ? [activeGroup] : [];
    const openKeys = opened?.path === currentPath && opened.collapsed === collapsed ? opened.keys : defaultKeys;

    const items = MENU.map(({ label, Icon, children, chevron = true }) => {
        const active = label === activeGroup;
        const pages = children.map((child) => ({
            key: child.path,
            label: <Link to={child.path}>{child.label}</Link>,
        }));
        return {
            key: label,
            label,
            icon: <Icon color={active ? ACTIVE_ICON_COLOR : ICON_COLOR} />,
            className: `${active ? "sidebar-group-active" : ""}${chevron ? "" : " sidebar-group-plain"}`,
            popupClassName: "sidebar-flyout",
            children: collapsed ? [{ type: "group", key: `${label}-title`, label, children: pages }] : pages,
        };
    });

    // One group open at a time (devtest); the popups of the collapsed bar are free.
    const changeOpen = (keys) => {
        const next = collapsed ? keys : keys.filter((key) => !openKeys.includes(key));
        setOpened({ path: currentPath, collapsed, keys: next });
    };

    const toggle = () => {
        setOpened(null);
        onCollapsedChange(!collapsed);
    };

    return (
        <Layout.Sider
            className="sidebar"
            theme="light"
            width={242}
            collapsedWidth={76}
            collapsed={collapsed}
            trigger={null}
        >
            <Menu
                className="sidebar-menu"
                mode="inline"
                items={items}
                openKeys={openKeys}
                onOpenChange={changeOpen}
                selectedKeys={[currentPath]}
                inlineIndent={10}
                expandIcon={({ isOpen }) => (
                    <ChevronDownIcon className={`sidebar-chevron${isOpen ? " sidebar-chevron-open" : ""}`} />
                )}
                aria-label="Main navigation"
            />

            <Button
                type="text"
                className="sidebar-toggle"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                aria-expanded={!collapsed}
                onClick={toggle}
            >
                <SidebarCollapseIcon className="sidebar-toggle-icon" />
                <span className="sidebar-toggle-label">Collapse</span>
            </Button>
        </Layout.Sider>
    );
}

function Header({ homePath, currentPath, chatOpen, onChatToggle }) {
    return (
        <header className="app-header">
            <Link className="app-header-logo" to={homePath} aria-label="iSEM.ai home">
                <img src={logo} alt="iSEM.ai" width={114.66} height={18} />
            </Link>

            <div className="app-header-actions">
                <Tooltip title="Notification" placement="bottom">
                    <Button className="header-icon" aria-label="Notifications">
                        <Badge dot><BellIcon /></Badge>
                    </Button>
                </Tooltip>
                <Tooltip title="Messenger" placement="bottom">
                    <Button
                        className="header-icon"
                        aria-label="AI chat"
                        aria-expanded={chatOpen}
                        onClick={onChatToggle}
                    >
                        <Badge dot className="header-badge-chat"><MessageIcon color={chatOpen ? "#E53935" : undefined} /></Badge>
                        <span className="header-ai">AI</span>
                    </Button>
                </Tooltip>
                <MoreMenu currentPath={currentPath} />
                <UserMenu />
            </div>
        </header>
    );
}

export default function AppLayout({ currentRoute, children }) {
    const { pathname, search } = useLocation();
    const contentRef = useRef(null);
    const [wideCollapsed, setWideCollapsed] = useState(false);
    const [narrowCollapsed, setNarrowCollapsed] = useState(true);
    const collapsed = currentRoute.narrowMenu ? narrowCollapsed : wideCollapsed;
    const setCollapsed = currentRoute.narrowMenu ? setNarrowCollapsed : setWideCollapsed;
    const [chatOpen, setChatOpen] = useState(false);

    // The content area scrolls, not the window, so a new page has to start at the top itself.
    useLayoutEffect(() => {
        contentRef.current.scrollTo(0, 0);
    }, [pathname]);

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
                <main ref={contentRef} className={`app-layout-content${collapsed ? " app-layout-content-wide" : ""}`}>
                    <Breadcrumb className="breadcrumb" separator=" > ">
                        {currentRoute.crumbs.slice(0, -1).map(({ label, path, keepQuery }) => (
                            <Breadcrumb.Item key={path}>
                                <Link className="breadcrumb-link" to={keepQuery ? path + search : path}>{label}</Link>
                            </Breadcrumb.Item>
                        ))}
                        <Breadcrumb.Item>
                            <span className="breadcrumb-current" aria-current="page">
                                {currentRoute.crumbs[currentRoute.crumbs.length - 1]}
                            </span>
                        </Breadcrumb.Item>
                    </Breadcrumb>
                    {children}
                </main>
            </div>
        </div>
    );
}
