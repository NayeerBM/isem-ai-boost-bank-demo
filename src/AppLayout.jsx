import { useState } from "react";
import { Button } from "antd";
import logo from "./assets/logo.svg";
import { ChevronUp, Home } from "./assets/images/SVGLogo";
import "./AppLayout.scss";

function Sidebar({ routes, currentPath }) {
    const [open, setOpen] = useState(true);

    return (
        <nav className="sidebar" aria-label="Main navigation">
            <Button
                type="text"
                className="sidebar-group"
                aria-expanded={open}
                aria-controls="sidebar-dashboard"
                onClick={() => setOpen((value) => !value)}
            >
                <span className="sidebar-group-label">
                    <Home />
                    Dashboard
                </span>
                <ChevronUp
                    className={`sidebar-chevron${open ? "" : " sidebar-chevron-closed"}`}
                />
            </Button>

            {open && (
                <ul id="sidebar-dashboard" className="sidebar-list">
                    {routes.map((route) => {
                        const active = route.path === currentPath;
                        return (
                            <li key={route.path}>
                                <a
                                    href={route.path}
                                    className={`sidebar-link${active ? " sidebar-link-active" : ""}`}
                                    aria-current={active ? "page" : undefined}
                                >
                                    {route.title}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            )}
        </nav>
    );
}

export default function AppLayout({ routes, currentPath, children }) {
    const current = routes.find((route) => route.path === currentPath);

    return (
        <div className="app-layout">
            <header className="app-header">
                <a
                    className="app-header-logo"
                    href={routes[0].path}
                    aria-label="iSEM.ai home"
                >
                    <img src={logo} alt="iSEM.ai" width={115} height={18} />
                </a>
            </header>

            <div className="app-layout-body">
                <Sidebar routes={routes} currentPath={currentPath} />
                <main className="app-layout-content">
                    <div className="app-layout-breadcrumb">
                        <nav className="breadcrumb" aria-label="Breadcrumb">
                            {"Dashboard > "}
                            <span
                                className="breadcrumb-current"
                                aria-current="page"
                            >
                                {current.title}
                            </span>
                        </nav>
                    </div>
                    {children}
                </main>
            </div>
        </div>
    );
}
