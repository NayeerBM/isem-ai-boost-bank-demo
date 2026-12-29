import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import SegmentTabs from "../../components/SegmentTabs/SegmentTabs";
import KycSearch from "./KycSearch/KycSearch";
import KycHistory from "./KycHistory/KycHistory";
import "./KycScreening.scss";

const TABS = [
    { key: "search", label: "Search", Panel: KycSearch },
    { key: "history", label: "History", Panel: KycHistory },
];

function pickTab(tab) {
    return TABS.some((item) => item.key === tab) ? tab : TABS[0].key;
}

export default function KycScreening() {
    const [params] = useSearchParams();
    const [tab, setTab] = useState(() => pickTab(params.get("tab")));
    const { Panel } = TABS.find((item) => item.key === tab);

    return (
        <div className="kyc-screening">
            <SegmentTabs
                label="KYC Screening"
                items={TABS.map((item) => ({ ...item, className: `kyc-screening-tab-${item.key}` }))}
                value={tab}
                onChange={setTab}
            />

            <div className="kyc-screening-panel" role="tabpanel">
                <Panel />
            </div>
        </div>
    );
}
