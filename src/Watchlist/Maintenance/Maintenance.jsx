import LinkButton from "../../components/LinkButton/LinkButton";
import { CategoryIcon, ExposureIcon } from "../../assets/icons/SVGLogo";
import { MAINTENANCE_CATEGORY_PATH, MAINTENANCE_EXPOSURE_PATH } from "../../routePaths";
import "./Maintenance.scss";

const TYPES = [
    {
        label: "Exposure",
        Icon: ExposureIcon,
        text: "To update and maintain exposure findings on cases investigated",
        path: MAINTENANCE_EXPOSURE_PATH,
    },
    {
        label: "Category",
        Icon: CategoryIcon,
        text: "To update and maintain category filtering",
        path: MAINTENANCE_CATEGORY_PATH,
    },
];

export default function Maintenance() {
    return (
        <div className="maintenance">
            <h2 className="maintenance-title">Select maintenance</h2>
            <div className="maintenance-cards">
                {TYPES.map(({ label, Icon, text, path }) => (
                    <LinkButton key={label} type="text" className="maintenance-card" to={path}>
                        <Icon className="maintenance-card-icon" />
                        <strong>{label}</strong>
                        <span className="maintenance-card-text">{text}</span>
                    </LinkButton>
                ))}
            </div>
        </div>
    );
}
