import { useState } from "react";
import { Button, Input, InputNumber, message } from "antd";
import { EditOutlined, EyeOutlined } from "@ant-design/icons";
import { SearchIcon } from "../../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../../components/ActionButton";
import LinkButton from "../../../components/LinkButton";
import MatchChip from "../../../components/MatchChip";
import StackedTitle from "../../../components/StackedTitle";
import useLoading, { ACTION_DELAY } from "../../../hooks/useLoading";
import { MAINTENANCE_PATH } from "../../../routePaths";
import { DoneCard, StepProgress } from "../../BatchScreening/BatchUpload/UploadParts";
import PagedTable from "../PagedTable";
import { findCases, getMatches, getRedFlags, updateMatch } from "../maintenanceData";
import MatchDetailModal from "./MatchDetailModal";
import UpdateRecordModal from "./UpdateRecordModal";

const STEPS = ["Search Record", "Update Record", "Validation"];
const DATE = /^(\d{2})-(\d{2})-(\d{4})$/;
const sortable = (value) => String(value).replace(DATE, "$3$2$1");
const by = (key) => (a, b) => sortable(a[key]).localeCompare(sortable(b[key]), undefined, { numeric: true });
const column = (key, title, width, extra) => ({ key, dataIndex: key, title, width, sorter: by(key), ...extra });
const stacked = (key, small, top, bottom, width) => column(key, <StackedTitle top={top} bottom={bottom} />, width, {
    render: (value, row) => <StackedTitle top={value} bottom={row[small]} />,
});
const chip = { render: (value) => <MatchChip value={value} /> };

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
    stacked("source", "entityId", "Info Source", "Entity ID", 129),
    column("nameMatch", "Name Match", 118, chip),
    column("faceMatch", "Face Match", 118, chip),
    column("findings", "Findings", 121, { ellipsis: true }),
    stacked("name", "idReference", "Name", "ID Reference", 118),
    column("birthDate", "Date of Birth", 120),
    stacked("entityType", "gender", "Entity Type", "Gender", 106),
    column("country", "Country", 119),
    column("category", "Category", 119),
];

const matchText = (rows, text) => {
    const search = text.trim().toLowerCase();
    return rows.filter((row) => Object.values(row).some((value) => String(value ?? "").toLowerCase().includes(search)));
};

function SearchBox({ label, value, onChange }) {
    return (
        <Input
            className="kyc-history-search maintenance-toolbar-end"
            placeholder="Search"
            aria-label={label}
            prefix={<SearchIcon />}
            allowClear
            value={value}
            onChange={(event) => onChange(event.target.value)}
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
    const [caseId, setCaseId] = useState(null);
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
        setCaseId(null);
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
                    <h2 className="batch-upload-title">Search Record</h2>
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
                        <InputNumber
                            id="exposure-case"
                            className="kyc-input-number"
                            min={0}
                            controls={false}
                            disabled={Boolean(cases)}
                            value={caseId}
                            onChange={setCaseId}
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
        {
            key: "action",
            title: "Action",
            width: 90,
            align: "center",
            fixed: "right",
            className: "kyc-history-action batch-action-cell",
            render: (_, row) => (
                <>
                    <ActionButton label={`Edit ${row.entityId}`} tip="Edit" onClick={() => setEdited(row)}><EditOutlined /></ActionButton>
                    <ActionButton label={`More details of ${row.entityId}`} tip="More Details" onClick={() => setViewed(row)}>
                        <EyeOutlined />
                    </ActionButton>
                </>
            ),
        },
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
