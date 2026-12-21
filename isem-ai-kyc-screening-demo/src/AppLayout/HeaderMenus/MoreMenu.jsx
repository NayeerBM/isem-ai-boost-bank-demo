import { Button, Popover } from "antd";
import LinkButton from "../../components/LinkButton";
import {
    AppCenterIcon,
    AppsIcon,
    GuidebookIcon,
    PeopleIcon,
    SettingsIcon,
} from "../../assets/SVGIcon/SVGLogo";
import {
    APP_CENTER_PATH,
    GUIDEBOOK_PATH,
    PEOPLE_PATH,
    SETTINGS_PATH,
} from "../../routePaths";
import "./HeaderMenus.scss";

const ITEMS = [
    { label: "People", Icon: PeopleIcon, path: PEOPLE_PATH },
    { label: "App Center", Icon: AppCenterIcon, path: APP_CENTER_PATH },
    { label: "Settings", Icon: SettingsIcon, path: SETTINGS_PATH },
    { label: "Guidebook", Icon: GuidebookIcon, path: GUIDEBOOK_PATH },
];

export default function MoreMenu({ currentPath }) {
    const content = (
        <ul className="more-menu">
            {ITEMS.map(({ label, Icon, path }) => {
                const current = path === currentPath;
                return (
                    <li key={label} className="more-menu-item">
                        <LinkButton
                            type="text"
                            to={path}
                            className={`more-menu-tile${current ? " more-menu-tile-active" : ""}`}
                            aria-label={label}
                            aria-current={current ? "page" : undefined}
                        >
                            <Icon />
                        </LinkButton>
                        <span className="more-menu-label" aria-hidden="true">{label}</span>
                    </li>
                );
            })}
        </ul>
    );

    return (
        <Popover
            trigger={["hover", "click"]}
            mouseEnterDelay={0.1}
            mouseLeaveDelay={0.1}
            placement="bottom"
            align={{ offset: [0, 8] }}
            overlayClassName="header-popover"
            content={content}
        >
            <Button type="text" className="header-icon" aria-label="More apps">
                <AppsIcon />
            </Button>
        </Popover>
    );
}
