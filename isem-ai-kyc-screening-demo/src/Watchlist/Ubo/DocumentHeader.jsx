import { Tooltip } from "antd";
import { FileTextIcon, OfficeIcon, OrgChartIcon, TimerIcon } from "../../assets/SVGIcon/SVGLogo";
import { DOCUMENTS } from "./uboData";
import "./Ubo.scss";

const ICONS = {
    "company-profile": OfficeIcon,
    "business-profile": FileTextIcon,
    "shareholder-analysis": OrgChartIcon,
};

export default function DocumentHeader({ name, slug, expiry, children }) {
    const Icon = ICONS[slug];

    return (
        <header className="ubo-header">
            <div>
                <div className="ubo-header-name ubo-header-company">
                    <h1>{name}</h1>
                    {expiry && (
                        <Tooltip
                            placement="bottom"
                            align={{ offset: [0, -11] }}
                            overlayClassName="ubo-expiry-tooltip"
                            title={(
                                <div className="ubo-expiry">
                                    <p>
                                        {"Document will expire in "}
                                        <strong>{`${DOCUMENTS[slug].expiresIn} days`}</strong>
                                        {" on "}
                                        <strong>{expiry.expiry}</strong>
                                        . Download document before expiry date.
                                    </p>
                                    <p>{`Date Requested: ${expiry.requested}`}</p>
                                </div>
                            )}
                        >
                            <TimerIcon />
                        </Tooltip>
                    )}
                </div>
                <p className="ubo-header-document">
                    <Icon width={20} height={20} color="#264886" />
                    {DOCUMENTS[slug].title}
                </p>
            </div>
            <div className="ubo-header-actions">{children}</div>
        </header>
    );
}
