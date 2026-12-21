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

// Figma Components > header > "more menu" (128x160): four 36px tiles, the
// one in use outlined in #264886 ("More" icon when sub-menu is selected).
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
            // Like devtest: opens on hover after 0.1s (click works too).
            trigger={["hover", "click"]}
            mouseEnterDelay={0.1}
            mouseLeaveDelay={0.1}
            placement="bottom"
            // Same top as the user menu (53px); Figma does not place this one.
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
