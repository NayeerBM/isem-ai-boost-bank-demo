import { useState } from "react";
import { Button } from "antd";
import ActionButton from "../../../components/ActionButton/ActionButton";
import RecordTable from "../../../components/RecordTable/RecordTable";
import SegmentTabs from "../../../components/SegmentTabs/SegmentTabs";
import MatchDetailModal from "../../Maintenance/Exposure/MatchDetailModal";
import BuildCaseModal from "../../Ubo/BuildCaseModal";
import NameScreeningModal from "../../Ubo/NameScreeningModal";
import StatCards from "../../Ubo/StatCards";
import UboSection from "../../Ubo/UboSections";
import { FileDownloadIcon, InfoCircleIcon, ViewIcon } from "../../../assets/icons/SVGLogo";
import { downloadFile } from "../../../utils/downloadFile";
import { column } from "../../../utils/tableColumns";
import { findMatches } from "../../KycScreening/kycScreeningData";
import { hitColumns, matchColumns, noMatchColumns } from "../../Ubo/resultColumns";
import { DOCUMENTS, documentText, getHits, getUboRecord, screenPeople, UBO_TABS } from "../../Ubo/uboData";
import "../../Ubo/Ubo.scss";

const TABLE_WIDTH = 864;
const FILES_TAB = { key: "files", label: "Download Files" };
const FILE_COLUMNS = [
    column("title", "Document Type", 257),
    column("expiry", "Expiry Date", 259),
    column("requested", "Requested Date", 258),
];
const FLAG_TABS = [
    { key: "match", label: "Match Record" },
    { key: "noMatch", label: "No Match Record" },
];
const MATCH = matchColumns([163, 163, 162, 163, 163]);
const NO_MATCH = noMatchColumns([270, 290, 304]);
const HITS = hitColumns([120, 111, 112, 110, 111, 100, 110]);

function companyRecord({ company, registrationNo, match }) {
    const matches = findMatches(company, registrationNo);
    const found = matches.find((row) => row.key === match) ?? matches[0];
    return getUboRecord(found.name, found.registrationNo);
}

function DownloadFiles({ company, documents }) {
    return (
        <>
            <div className="ubo-files">
                <RecordTable
                    plain
                    name="UBO files"
                    columns={FILE_COLUMNS}
                    rows={documents}
                    action={(_, row) => (
                        <ActionButton
                            label={`Download ${row.title}`}
                            tip="Download"
                            onClick={() => downloadFile(`${company.name} - ${row.title}.csv`, documentText(company, [row.slug]))}
                        >
                            <FileDownloadIcon />
                        </ActionButton>
                    )}
                />
            </div>
            <p className="ubo-note ubo-note-icon">
                <InfoCircleIcon />
                Full UBO information is available in these downloadable files. Download document before expiry date.
            </p>
        </>
    );
}

export function UboInfoTab({ record, onScreened }) {
    const [sub, setSub] = useState(FILES_TAB.key);
    const [screening, setScreening] = useState(false);
    const { documents } = record.ubo;
    const slugs = documents.map((item) => item.slug);
    const company = companyRecord(record.ubo);
    const tabs = [FILES_TAB, ...UBO_TABS.filter(({ key }) => slugs.some((slug) => DOCUMENTS[slug].tabs.includes(key)))];

    return (
        <>
            <SegmentTabs className="case-sub-tabs" size="body" label="UBO info" items={tabs} value={sub} onChange={setSub} />
            {sub === FILES_TAB.key
                ? <DownloadFiles company={company} documents={documents} />
                : (
                        <UboSection
                            tab={sub}
                            record={company}
                            documents={slugs}
                            width={TABLE_WIDTH}
                            onScreen={slugs.includes("company-profile") ? () => setScreening(true) : undefined}
                        />
                    )}
            <NameScreeningModal
                toCase
                open={screening}
                record={company}
                onClose={() => setScreening(false)}
                onProceed={(keys) => {
                    setScreening(false);
                    onScreened(keys);
                }}
            />
        </>
    );
}

export function UboFlagsTab({ record }) {
    const [sub, setSub] = useState(FLAG_TABS[0].key);
    const company = companyRecord(record.ubo);
    const { screened } = record.ubo;
    const result = screenPeople(company, screened === "all" ? undefined : screened);
    const [person, setPerson] = useState(result.match[0]?.key);
    const [building, setBuilding] = useState(false);
    const [viewed, setViewed] = useState(null);
    const isMatch = sub === "match";
    const name = result.match.find((row) => row.key === person)?.name;
    const buildButton = <Button className="toolbar-pill" onClick={() => setBuilding(true)}>Build Case</Button>;

    return (
        <>
            <SegmentTabs className="case-sub-tabs" size="body" label="UBO flags" items={FLAG_TABS} value={sub} onChange={setSub} />
            <StatCards joined result={result} />
            {isMatch
                ? (
                        <RecordTable
                            key="match"
                            name="UBO match records"
                            className="maintenance-table-tall"
                            columns={MATCH}
                            rows={result.match}
                            selected={person}
                            onSelect={setPerson}
                            extra={buildButton}
                        />
                    )
                : <RecordTable key="noMatch" name="UBO no match records" className="maintenance-table-tall" columns={NO_MATCH} rows={result.noMatch} extra={buildButton} />}
            {isMatch && person && (
                <RecordTable
                    key={person}
                    name="UBO hits"
                    className="maintenance-table-tall"
                    columns={HITS}
                    rows={getHits(person).map((hit) => ({ ...hit, name }))}
                    action={(_, row) => <ActionButton label={`View ${row.entityId}`} tip="View" onClick={() => setViewed(row)}><ViewIcon /></ActionButton>}
                />
            )}
            <MatchDetailModal row={viewed} onClose={() => setViewed(null)} />
            <BuildCaseModal open={building} record={company} person={person} onClose={() => setBuilding(false)} />
        </>
    );
}
