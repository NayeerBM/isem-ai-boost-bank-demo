import { useMemo, useState } from "react";
import { Button, Empty } from "antd";
import { BackArrowIcon, ViewIcon } from "../../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../../components/ActionButton";
import LinkButton from "../../../components/LinkButton";
import RecordTable from "../../../components/RecordTable";
import SegmentTabs from "../../../components/SegmentTabs";
import { UBO_SCREENING_OVERVIEW_PATH } from "../../../routePaths";
import { withQuery } from "../../../utils/withQuery";
import MatchDetailModal from "../../Maintenance/Exposure/MatchDetailModal";
import BuildCaseModal from "../../Ubo/BuildCaseModal";
import { hitColumns } from "../../Ubo/resultColumns";
import StatCards from "../../Ubo/StatCards";
import { getHits, screenPeople } from "../../Ubo/uboData";
import useUboQuery from "./useUboQuery";
import "../KycSearch/KycSearch.scss";
import "../UboMatchSelection/UboMatchSelection.scss";
import "../../Ubo/Ubo.scss";

const COLUMNS = hitColumns([133, 135, 133, 134, 132, 134, 134, 133]);
const TABS = [{ key: "match", label: "Match Record" }];

export default function NameResults() {
    const { params, record, ubo } = useUboQuery();
    const [building, setBuilding] = useState(false);
    const [viewed, setViewed] = useState(null);
    const key = params.get("person");
    const person = useMemo(() => (record && key ? screenPeople(record, [key]).rows[0] : null), [record, key]);
    const rows = useMemo(() => (person ? getHits(key).map((hit) => ({ ...hit, name: person.name })) : []), [person, key]);

    if (!person) return <Empty className="ubo-missing" image={Empty.PRESENTED_IMAGE_SIMPLE} />;

    const query = Object.fromEntries(params);
    delete query.person;

    return (
        <>
            <div>
                <LinkButton type="text" className="category-back" to={withQuery(UBO_SCREENING_OVERVIEW_PATH, query)}>
                    <BackArrowIcon />
                    Back
                </LinkButton>
            </div>

            <header className="ubo-header">
                <div>
                    <div className="ubo-header-name"><h1>{person.name}</h1></div>
                    <p className="ubo-header-line">{record.name}</p>
                    <p className="ubo-header-line ubo-header-role">{`${person.category} • ${person.role}`}</p>
                </div>
                <div className="ubo-header-actions">
                    <Button type="primary" className="kyc-primary-button" onClick={() => setBuilding(true)}>Build Case</Button>
                </div>
            </header>

            <div className={`ubo-match-banner ubo-banner ubo-match-banner-${rows.length ? "found" : "none"}`} role="status">
                {rows.length ? "MATCH FOUND" : "NO MATCH FOUND"}
            </div>

            <StatCards hits result={{ match: [person] }} />
            <SegmentTabs label="Name results" className="ubo-tabs" items={TABS} value="match" />

            <div className="ubo-name-records">
                <RecordTable
                    name="match records"
                    className="maintenance-table-tall"
                    columns={COLUMNS}
                    rows={rows}
                    scrollX={1158}
                    action={(_, row) => <ActionButton label={`View ${row.entityId}`} tip="View" onClick={() => setViewed(row)}><ViewIcon /></ActionButton>}
                />
            </div>

            <MatchDetailModal row={viewed} onClose={() => setViewed(null)} />
            <BuildCaseModal open={building} record={record} person={key} ubo={ubo} onClose={() => setBuilding(false)} />
        </>
    );
}
