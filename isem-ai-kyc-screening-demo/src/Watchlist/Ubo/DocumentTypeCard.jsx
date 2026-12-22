import { FileTextIcon, OfficeIcon, OrgChartIcon } from "../../assets/SVGIcon/SVGLogo";
import LinkButton from "../../components/LinkButton";
import { UBO_VIEW_SAMPLE_PATH } from "../../routePaths";
import { withQuery } from "../../utils/withQuery";

const DOCUMENT_ICONS = {
    companyProfile: OfficeIcon,
    businessProfile: FileTextIcon,
    shareholderAnalysis: OrgChartIcon,
};

// wide: the full-width card of the UBO Checking modal, which shows the price only when selected.
export default function DocumentTypeCard({ type, selected, wide, onSelect }) {
    const { key, slug, title, description, credit } = type;
    const disabled = type.disabled && !wide;
    const Icon = DOCUMENT_ICONS[key];
    const className = [
        "ubo-document-card",
        selected && "ubo-document-card-selected",
        disabled && "ubo-document-card-disabled",
        wide && "ubo-document-card-wide",
    ].filter(Boolean).join(" ");

    return (
        <div
            className={className}
            role="radio"
            aria-checked={selected}
            aria-disabled={disabled}
            tabIndex={disabled ? -1 : 0}
            onClick={() => !disabled && onSelect(key)}
            onKeyDown={(event) => {
                if (!disabled && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    onSelect(key);
                }
            }}
        >
            <div className="ubo-document-card-info">
                <Icon color={disabled ? "#7F7F7F" : "#264886"} />
                <span className="ubo-document-card-title">{title}</span>
                <p className="ubo-document-card-body">{description}</p>
            </div>

            {(wide ? selected : !disabled) && (
                <>
                    <div className="ubo-document-card-price">
                        <span className="ubo-document-card-price-label">Total Deductible Credit</span>
                        <span className="ubo-document-card-price-value">{credit}</span>
                    </div>
                    <LinkButton
                        type="link"
                        className="ubo-document-card-sample"
                        to={withQuery(UBO_VIEW_SAMPLE_PATH, { document: slug })}
                        onClick={(event) => event.stopPropagation()}
                    >
                        View Sample
                    </LinkButton>
                </>
            )}
        </div>
    );
}
