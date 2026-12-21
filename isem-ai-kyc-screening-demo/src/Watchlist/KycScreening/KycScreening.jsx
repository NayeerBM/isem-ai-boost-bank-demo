import { useState } from "react";
import { Button } from "antd";
import KycSearch from "./KycSearch/KycSearch";
import KycHistory from "./KycHistory/KycHistory";
import { useSearchParams } from "react-router-dom";
import "./KycScreening.scss";

const TABS = [
    { key: "search", label: "Search", Panel: KycSearch },
    { key: "history", label: "History", Panel: KycHistory },
];

// "#/watchlist/kyc-screening?tab=history&type=ubo" opens History > UBO (used by Back).
function pickTab(tab) {
    return TABS.some((item) => item.key === tab) ? tab : TABS[0].key;
}

export default function KycScreening() {
    const [params] = useSearchParams();
    const [tab, setTab] = useState(() => pickTab(params.get("tab")));
    const { Panel } = TABS.find((item) => item.key === tab);

    return (
        <div className="kyc-screening">
            <div className="kyc-segment kyc-screening-tabs" role="tablist" aria-label="KYC Screening">
                {TABS.map((item) => {
                    const active = item.key === tab;
                    return (
                        <Button
                            key={item.key}
                            type="text"
                            role="tab"
                            aria-selected={active}
                            className={`kyc-segment-item kyc-screening-tab kyc-screening-tab-${item.key}${active ? " kyc-segment-item-active" : ""}`}
                            onClick={() => setTab(item.key)}
                        >
                            {item.label}
                        </Button>
                    );
                })}
            </div>

            <div className="kyc-screening-panel" role="tabpanel">
                <Panel />
            </div>
        </div>
    );
}
