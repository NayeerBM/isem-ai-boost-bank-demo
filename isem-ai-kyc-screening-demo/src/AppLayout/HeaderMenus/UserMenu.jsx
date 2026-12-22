import { Avatar, Button, message, Popover } from "antd";
// import { Link } from "react-router-dom";
import {
    LogOutIcon,
    UserMenuBriefcaseIcon,
    UserMenuChevronIcon,
    UserMenuMapPinIcon,
    UserMenuUserIcon,
} from "../../assets/SVGIcon/SVGLogo";
// import { LOGIN_PATH } from "../../routePaths";
import "./HeaderMenus.scss";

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
                <Avatar className="user-menu-avatar">{USER.initials}</Avatar>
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
                {/* No login page yet: turn back into <Link to={LOGIN_PATH}> when there is one. */}
                <Button type="link" className="user-menu-logout" onClick={() => message.info("Log out is not available yet.")}>
                    <LogOutIcon className="user-menu-icon" />
                    <span>Log Out</span>
                </Button>
            </div>
        </div>
    );

    return (
        <Popover
            mouseEnterDelay={0.1}
            mouseLeaveDelay={0.1}
            placement="bottomRight"
            align={{ offset: [1, 3] }}
            overlayClassName="header-popover"
            content={content}
        >
            <Button type="text" className="header-user" aria-label="User menu">
                <Avatar className="header-avatar">{USER.initials}</Avatar>
                <UserMenuChevronIcon />
            </Button>
        </Popover>
    );
}
