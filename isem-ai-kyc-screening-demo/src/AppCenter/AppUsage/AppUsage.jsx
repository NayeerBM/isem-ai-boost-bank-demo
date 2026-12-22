import { Button, message } from "antd";
import { useNavigate } from "react-router-dom";
import {
    AlertCircleIcon,
    ArchiveIcon,
    BackArrowIcon,
    CardIcon,
    EyeIcon,
    TxMonitoringIcon,
    UsageAidaIcon,
    UsageProfileIcon,
    UsageUboIcon,
} from "../../assets/SVGIcon/SVGLogo";
import { APP_USAGE_UBO_PATH } from "../../routePaths";
import "../../Watchlist/Maintenance/Maintenance.scss";
import "./AppUsage.scss";

const USAGES = [
    ["Onboard Monitoring", "View usage statistics for Onboard Monitoring module", ArchiveIcon],
    ["Client Profile Management", "View usage statistics for Client Profile Management module", UsageProfileIcon],
    ["Watchlist Monitoring", "View usage statistics for Watchlist Monitoring module", AlertCircleIcon],
    ["Transaction Monitoring", "View usage statistics for Transaction Monitoring module", TxMonitoringIcon],
    ["Transaction Screening", "View usage statistics for Transaction Screening module", CardIcon],
    ["Fraud Monitoring", "View usage statistics for Fraud Monitoring module", EyeIcon],
    ["AI Digital Assistant (AIDA)", "View usage statistics for AIDA Report Generation", UsageAidaIcon],
    ["UBO Screening", "View usage statistics for API call on UBO check", UsageUboIcon, APP_USAGE_UBO_PATH],
];

export default function AppUsage() {
    const navigate = useNavigate();

    return (
        <>
            <div>
                <Button type="text" className="category-back" onClick={() => navigate(-1)}>
                    <BackArrowIcon />
                    Back
                </Button>
            </div>
            <h1 className="usage-title">Select usages</h1>
            <div className="usage-cards">
                {USAGES.map(([title, text, Icon, path]) => (
                    <Button
                        key={title}
                        type="text"
                        className="usage-card"
                        onClick={() => (path ? navigate(path) : message.info(`${title} usage is not available yet.`))}
                    >
                        {path ? <Icon /> : <Icon width={24} height={24} color="#264886" />}
                        <strong>{title}</strong>
                        <small>{text}</small>
                    </Button>
                ))}
            </div>
        </>
    );
}
