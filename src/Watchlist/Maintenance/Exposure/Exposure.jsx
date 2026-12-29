import { useState } from "react";
import { Button, Input, message } from "antd";
import SearchInput from "../../../components/SearchInput/SearchInput";
import ActionButton from "../../../components/ActionButton/ActionButton";
import LinkButton from "../../../components/LinkButton/LinkButton";
import PagedTable from "../../../components/PagedTable/PagedTable";
import { DoneCard, StepProgress } from "../../BatchScreening/BatchUpload/UploadParts";
import MatchDetailModal from "./MatchDetailModal";
import UpdateRecordModal from "./UpdateRecordModal";
import useLoading, { ACTION_DELAY } from "../../../hooks/useLoading";
import { RowEditIcon, ViewIcon } from "../../../assets/icons/SVGLogo";
import { MAINTENANCE_PATH } from "../../../routePaths";
import { searchRows } from "../../../utils/searchRows";
import { actionColumn, chipColumn, column, stackedColumn } from "../../../utils/tableColumns";
import { findCases, getMatches, getRedFlags, updateMatch } from "../maintenanceData";

const STEPS = ["Search Record", "Update Record", "Validation"];

const CASE_COLUMNS = [
    column("caseId", "Case ID", 222),
    column("name", "Name", 221),
    column("status", "Case Status", 222),
    column("subStatus", "Sub Status", 221),
    column("createdDate", "Created Date", 222),
];

const FLAG_COLUMNS = [
    column("redFlagId", "Red Flag ID", 222),
    column("ruleCategory", "Rule Category", 221),
    column("scenarioType", "Scenario Type", 222),
    column("description", "Scenario Description", 221),
    column("createdDate", "Created Date", 222),
];

const MATCH_COLUMNS = [
    stackedColumn("source", "entityId", "Info Source", "Entity ID", 129),
    chipColumn("nameMatch", "Name Match", 118),
    chipColumn("faceMatch", "Face Match", 118),
    column("findings", "Findings", 121, { ellipsis: true }),
    stackedColumn("name", "idReference", "Name", "ID Reference", 118),
    column("birthDate", "Date of Birth", 120),
    stackedColumn("entityType", "gender", "Entity Type", "Gender", 106),
    column("country", "Country", 119),
    column("category", "Category", 119),
];

const matchText = (rows, text) => searchRows(rows, text, Object.keys(rows[0] ?? {}));

function SearchBox({ label, value, onChange }) {
    return (
        <SearchInput
            className="maintenance-toolbar-end"
            aria-label={label}
            value={value}
            onSearch={onChange}
        />
    );
}

function pickRow(selected, onSelect) {
    return {
        rowSelection: { type: "radio", columnWidth: 50, selectedRowKeys: selected ? [selected] : [], onChange: ([key]) => onSelect(key) },
        onRow: (row) => ({ onClick: () => onSelect(row.key) }),
    };
}

function SearchStep({ onNext }) {
    const [name, setName] = useState("");
    const [caseId, setCaseId] = useState("");
    const [searching, setSearching] = useState(false);
    const [cases, setCases] = useState(null);
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState();
    const ready = name.trim() !== "" || Boolean(caseId);

    const search = () => {
        if (!ready || searching) return;
        setSearching(true);
        setTimeout(() => {
            setSearching(false);
            setCases(findCases(name, caseId));
            setSelected(undefined);
        }, ACTION_DELAY);
    };

    const reset = () => {
        setName("");
        setCaseId("");
        setCases(null);
        setQuery("");
        setSelected(undefined);
    };

    const next = () => {
        if (selected) onNext(cases.find((row) => row.key === selected).caseId);
        else message.error("Please select Case ID.");
    };

    return (
        <>
            <section className="batch-upload-section">
                <div className="batch-upload-intro">
                    <h2 className="text-title">Search Record</h2>
                </div>
                <div className="batch-upload-body">
                    <div className="kyc-field">
                        <label className="text-label" htmlFor="exposure-name">Name</label>
                        <Input
                            id="exposure-name"
                            className="kyc-input"
                            disabled={Boolean(cases)}
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            onPressEnter={search}
                        />
                    </div>
                    <div className="kyc-field">
                        <label className="text-label" htmlFor="exposure-case">Case ID</label>
                        <Input
                            id="exposure-case"
                            className="kyc-input"
                            type="number"
                            min={0}
                            disabled={Boolean(cases)}
                            value={caseId}
                            onChange={(event) => setCaseId(event.target.value)}
                            onPressEnter={search}
                        />
                    </div>
                </div>
            </section>
            <div className="batch-upload-buttons">
                {!cases && <LinkButton className="kyc-secondary-button" to={MAINTENANCE_PATH}>Cancel</LinkButton>}
                <Button
                    type="primary"
                    className="kyc-primary-button"
                    disabled={!ready || Boolean(cases)}
                    loading={searching}
                    onClick={search}
                >
                    Search
                </Button>
            </div>

            {cases && (
                <>
                    <hr className="maintenance-divider" />
                    <div className="maintenance-toolbar">
                        <div className="maintenance-chips">
                            <h3 className="text-title">Select Record</h3>
                            {name.trim() && (
                                <span className="questnet-chip">
                                    <strong>Name:</strong>
                                    {` ${name.trim()}`}
                                </span>
                            )}
                            {caseId && (
                                <span className="questnet-chip">
                                    <strong>Case ID:</strong>
                                    {` ${caseId}`}
                                </span>
                            )}
                        </div>
                        <SearchBox label="Search cases" value={query} onChange={setQuery} />
                    </div>
                    <PagedTable
                        className="maintenance-table-middle"
                        columns={CASE_COLUMNS}
                        rows={matchText(cases, query)}
                        {...pickRow(selected, setSelected)}
                    />
                    <div className="batch-upload-buttons">
                        <Button className="kyc-secondary-button" onClick={reset}>Cancel</Button>
                        {cases.length > 0 && <Button type="primary" className="kyc-primary-button" onClick={next}>Next</Button>}
                    </div>
                </>
            )}
        </>
    );
}

function UpdateStep({ caseId, onBack, onSave }) {
    const [flag, setFlag] = useState();
    const [flagQuery, setFlagQuery] = useState("");
    const [matchQuery, setMatchQuery] = useState("");
    const [edited, setEdited] = useState(null);
    const [viewed, setViewed] = useState(null);
    const flagsLoading = useLoading(caseId);
    const matchesLoading = useLoading(flag);

    const selectFlag = (key) => {
        setFlag(key);
        setMatchQuery("");
    };

    const columns = [
        ...MATCH_COLUMNS,
        actionColumn((_, row) => (
            <>
                <ActionButton label={`Edit ${row.entityId}`} tip="Edit" onClick={() => setEdited(row)}><RowEditIcon /></ActionButton>
                <ActionButton label={`More details of ${row.entityId}`} tip="More Details" onClick={() => setViewed(row)}>
                    <ViewIcon />
                </ActionButton>
            </>
        )),
    ];

    return (
        <div className="exposure-update">
            <div className="maintenance-toolbar">
                <SearchBox
                    label="Search red flags"
                    value={flagQuery}
                    onChange={(value) => {
                        setFlagQuery(value);
                        setFlag(undefined);
                    }}
                />
            </div>
            <PagedTable
                loading={flagsLoading}
                columns={FLAG_COLUMNS}
                rows={matchText(getRedFlags(caseId), flagQuery)}
                {...pickRow(flag, selectFlag)}
            />
            {flag && (
                <>
                    <div className="maintenance-toolbar">
                        <SearchBox label="Search match records" value={matchQuery} onChange={setMatchQuery} />
                    </div>
                    <PagedTable
                        key={flag}
                        className="maintenance-table-tall"
                        loading={matchesLoading}
                        columns={columns}
                        rows={matchText(getMatches(flag), matchQuery)}
                    />
                </>
            )}
            <div className="batch-upload-buttons">
                <Button className="kyc-secondary-button" onClick={onBack}>Back</Button>
                {flag && <Button type="primary" className="kyc-primary-button" onClick={onSave}>Save</Button>}
            </div>
            <UpdateRecordModal
                row={edited}
                onClose={() => setEdited(null)}
                onSave={(values) => {
                    updateMatch(edited.key, values);
                    setEdited(null);
                }}
            />
            <MatchDetailModal row={viewed} onClose={() => setViewed(null)} />
        </div>
    );
}

export default function Exposure() {
    const [step, setStep] = useState(0);
    const [caseId, setCaseId] = useState();

    return (
        <div className="maintenance-page">
            <StepProgress steps={STEPS} step={step} />
            {step === 0 && (
                <SearchStep
                    onNext={(id) => {
                        setCaseId(id);
                        setStep(1);
                    }}
                />
            )}
            {step === 1 && <UpdateStep caseId={caseId} onBack={() => setStep(0)} onSave={() => setStep(2)} />}
            {step === 2 && <DoneCard text="Exposure maintenance has been submitted." onBack={() => setStep(0)} />}
        </div>
    );
}
