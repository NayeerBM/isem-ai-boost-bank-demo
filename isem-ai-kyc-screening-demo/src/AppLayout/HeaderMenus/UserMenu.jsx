import { Button, Popover } from "antd";
import { Link } from "react-router-dom";
import {
    LogOutIcon,
    UserMenuBriefcaseIcon,
    UserMenuChevronIcon,
    UserMenuMapPinIcon,
    UserMenuUserIcon,
} from "../../assets/SVGIcon/SVGLogo";
import { LOGIN_PATH } from "../../routePaths";
import "./HeaderMenus.scss";

// Signed-in user, sample values from Figma Components > header > "user menu".
const USER = {
    initials: "CO",
    name: "Compliance Officer",
    email: "a001@tessinternational.com",
    userId: "@complianceofficerL1",
    department: "People & Admin",
    branch: "Petaling Jaya, Selangor",
    lastLogin: "14-02-2025 16:32pm",
};

const DETAILS = [
    { key: "userId", Icon: UserMenuUserIcon },
    { key: "department", Icon: UserMenuBriefcaseIcon },
    { key: "branch", Icon: UserMenuMapPinIcon },
];

export default function UserMenu() {
    const content = (
        <div className="user-menu">
            <div className="user-menu-profile">
                <span className="user-menu-avatar">{USER.initials}</span>
                <div className="user-menu-names">
                    <span className="user-menu-name">{USER.name}</span>
                    <span className="user-menu-email">{USER.email}</span>
                </div>
            </div>

            <ul className="user-menu-details">
                {DETAILS.map(({ key, Icon }) => (
                    <li key={key}>
                        <Icon className="user-menu-icon" />
                        {USER[key]}
                    </li>
                ))}
            </ul>

            <div className="user-menu-footer">
                <p className="user-menu-login">
                    <strong>Last Login</strong>
                    {`: ${USER.lastLogin}`}
                </p>
                {/* Like devtest, Log Out leaves for the login URL (not built yet). */}
                <Link className="user-menu-logout" to={LOGIN_PATH}>
                    <LogOutIcon className="user-menu-icon" />
                    <span>Log Out</span>
                </Link>
            </div>
        </div>
    );

    return (
        <Popover
            // Like devtest: opens on hover after 0.1s (click works too).
            trigger={["hover", "click"]}
            mouseEnterDelay={0.1}
            mouseLeaveDelay={0.1}
            placement="bottomRight"
            // Figma: 3px below the avatar pill, 1px past its right edge.
            align={{ offset: [1, 3] }}
            overlayClassName="header-popover"
            content={content}
        >
            <Button type="text" className="header-user" aria-label="User menu">
                <span className="header-avatar">{USER.initials}</span>
                <UserMenuChevronIcon />
            </Button>
        </Popover>
    );
}
