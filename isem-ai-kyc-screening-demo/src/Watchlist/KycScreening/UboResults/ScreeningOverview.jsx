import { useMemo, useState } from "react";
import { Button, Empty } from "antd";
import { BackArrowIcon, ViewIcon } from "../../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../../components/ActionButton";
import LinkButton from "../../../components/LinkButton";
import RecordTable from "../../../components/RecordTable";
import SegmentTabs from "../../../components/SegmentTabs";
import { UBO_NAME_RESULTS_PATH, UBO_SEARCH_RESULTS_PATH } from "../../../routePaths";
import { withQuery } from "../../../utils/withQuery";
import BuildCaseModal from "../../Ubo/BuildCaseModal";
import DocumentHeader from "../../Ubo/DocumentHeader";
import { matchColumns, noMatchColumns } from "../../Ubo/resultColumns";
import StatCards from "../../Ubo/StatCards";
import { screenPeople } from "../../Ubo/uboData";
import useUboQuery from "./useUboQuery";
import "../KycSearch/KycSearch.scss";
import "../UboMatchSelection/UboMatchSelection.scss";

const TABS = [
    { key: "match", label: "Match Record" },
    { key: "noMatch", label: "No Match Record" },
];
const MATCH = matchColumns([214, 213, 214, 213, 214]);
const NO_MATCH = noMatchColumns([361, 389, 408]);

export default function ScreeningOverview() {
    const { params, setParams, record, slug, people, ubo } = useUboQuery();
    const [building, setBuilding] = useState(false);
    const result = useMemo(() => (record ? screenPeople(record, people) : null), [record, people]);

    if (!result) return <Empty className="ubo-missing" image={Empty.PRESENTED_IMAGE_SIMPLE} />;

    const query = Object.fromEntries(params);
    const tab = TABS.find(({ key }) => key === query.tab) ?? TABS[0];
    const found = result.match.length > 0;
    const isMatch = tab.key === "match";

    return (
        <>
            <div>
                <LinkButton type="text" className="category-back" to={withQuery(UBO_SEARCH_RESULTS_PATH, { ...query, tab: "directors" })}>
                    <BackArrowIcon />
                    Back
                </LinkButton>
            </div>

            <DocumentHeader name={record.name} slug={slug}>
                <Button type="primary" className="kyc-primary-button" onClick={() => setBuilding(true)}>Build Case</Button>
            </DocumentHeader>

            <div className={`ubo-match-banner ubo-banner ubo-match-banner-${found ? "found" : "none"}`} role="status">
                {found ? "MATCH FOUND" : "NO MATCH FOUND"}
            </div>

            <StatCards result={result} hits={!isMatch} />

            <SegmentTabs
                label="Screening overview"
                className="ubo-tabs"
                items={TABS}
                value={tab.key}
                onChange={(key) => setParams({ ...query, tab: key }, { replace: true })}
            />

            <RecordTable
                key={tab.key}
                name={tab.label}
                className="maintenance-table-tall"
                columns={isMatch ? MATCH : NO_MATCH}
                rows={result[tab.key]}
                scrollX={1158}
                action={isMatch
                    ? (_, row) => (
                            <ActionButton label={`View ${row.name}`} tip="View" to={withQuery(UBO_NAME_RESULTS_PATH, { ...query, person: row.key })}>
                                <ViewIcon />
                            </ActionButton>
                        )
                    : undefined}
            />

            <BuildCaseModal open={building} record={record} ubo={ubo} onClose={() => setBuilding(false)} />
        </>
    );
}
