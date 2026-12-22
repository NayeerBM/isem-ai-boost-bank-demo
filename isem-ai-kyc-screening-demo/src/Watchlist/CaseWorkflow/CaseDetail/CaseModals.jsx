import { useState } from "react";
import { Button, Checkbox, Descriptions, message, Modal, Select, Tag, Tooltip } from "antd";
import { CloseOutlined, InfoCircleOutlined, LinkOutlined } from "@ant-design/icons";
import RichText from "../../../components/RichText/RichText";
import CaseTable from "./CaseTable";
import { getHeadlines } from "../caseWorkflowData";
import "../../InternalUpload/IngestFile/IngestFile.scss";

const DECISIONS = ["Approve", "Reject", "Escalate"];
const LEVELS = ["Level 1", "Level 2", "Level 3"];
const USERS = ["abdullah", "aisyah", "kumar"];
const LOCATIONS = ["Shah Alam", "Kuala Lumpur", "Singapore"];

const toOptions = (list) => list.map((value) => ({ value, label: value }));

function CaseModal({ width = 500, children, ...props }) {
    return (
        <Modal
            width={width}
            centered
            destroyOnClose
            footer={null}
            closeIcon={<CloseOutlined className="ingest-modal-close" />}
            className="ingest-modal"
            {...props}
        >
            {children}
        </Modal>
    );
}

function DecisionSteps({ onApply, onClose }) {
    const [step, setStep] = useState("select");
    const [action, setAction] = useState();
    const [email, setEmail] = useState(false);
    const [bypass, setBypass] = useState(false);
    const [level, setLevel] = useState();

    if (step === "select") {
        return (
            <div className="case-decision">
                <label className="text-label" htmlFor="case-action">Select Action</label>
                <Select
                    id="case-action"
                    className="kyc-select"
                    popupClassName="kyc-select-dropdown"
                    placeholder="Please Select"
                    options={toOptions(DECISIONS)}
                    value={action}
                    onChange={setAction}
                />
                <Button type="primary" className="kyc-primary-button" disabled={!action} onClick={() => setStep("confirm")}>Next</Button>
            </div>
        );
    }

    if (step === "confirm") {
        const confirm = () => {
            if (bypass && !level) {
                message.error("Please fill in all fields.");
                return;
            }
            onApply(action, bypass ? level : undefined);
            setStep("done");
        };
        return (
            <div className={`case-decision${bypass ? " case-decision-bypass" : ""}`}>
                <p>
                    Are you sure you want to
                    {" "}
                    <strong>{action}</strong>
                    ?
                </p>
                <div className="case-decision-options">
                    {!bypass && <Checkbox checked={email} onChange={(event) => setEmail(event.target.checked)}>Send Email Notification</Checkbox>}
                    <span>
                        <Checkbox checked={bypass} onChange={(event) => setBypass(event.target.checked)}>Allow Bypass Escalation</Checkbox>
                        <Tooltip title="Allow case to bypass next level due to office unavailability."><InfoCircleOutlined /></Tooltip>
                    </span>
                </div>
                {bypass && (
                    <Select
                        className="kyc-select"
                        popupClassName="kyc-select-dropdown"
                        aria-label="Level"
                        placeholder="Please Select A Level"
                        options={toOptions(LEVELS)}
                        value={level}
                        onChange={setLevel}
                    />
                )}
                <div className="case-decision-buttons">
                    <Button className="kyc-secondary-button" onClick={onClose}>No</Button>
                    <Button type="primary" className="kyc-primary-button" onClick={confirm}>Yes</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="case-decision case-decision-done">
            <p>
                <strong>{action}</strong>
                {" "}
                on the case is successful
                {bypass && (
                    <>
                        {" "}
                        and escalated to
                        {" "}
                        <strong>{level}</strong>
                    </>
                )}
                .
            </p>
            <Button type="primary" className="kyc-primary-button" onClick={onClose}>Done</Button>
        </div>
    );
}

export function DecisionModal({ open, onApply, onClose }) {
    return (
        <CaseModal open={open} title="Case Decision" onCancel={onClose} className="ingest-modal case-decision-modal">
            <DecisionSteps onApply={onApply} onClose={onClose} />
        </CaseModal>
    );
}

function AssignForm({ action, record, onApply }) {
    const [values, setValues] = useState({ justification: "" });
    const update = (next) => setValues((current) => ({ ...current, ...next }));

    const submit = () => {
        if (!values.justification.trim()) {
            message.error("Please insert a justification.");
            return;
        }
        if (action !== "Review" && !(values.location && values.assignee)) {
            message.error("Please fill in all fields.");
            return;
        }
        onApply(values);
    };

    return (
        <>
            <Descriptions column={1} size="small">
                <Descriptions.Item label="Case ID">{record.caseId}</Descriptions.Item>
                <Descriptions.Item label="Current Assignee">{record.assignee}</Descriptions.Item>
                <Descriptions.Item label="Current Case Level">{record.level}</Descriptions.Item>
            </Descriptions>
            {action !== "Review" && [["location", "Location", LOCATIONS], ["assignee", "New Assignee", USERS]].map(([key, label, list]) => (
                <div key={key} className="exposure-modal-row">
                    <label className="text-label" htmlFor={`case-${key}`}>{label}</label>
                    <Select
                        id={`case-${key}`}
                        className="kyc-select"
                        popupClassName="kyc-select-dropdown"
                        placeholder="Please Select"
                        options={toOptions(list)}
                        value={values[key]}
                        onChange={(value) => update({ [key]: value })}
                    />
                </div>
            ))}
            <div className="exposure-modal-row">
                <span className="text-label">Justification</span>
                <RichText label="Justification" onChange={(justification) => update({ justification })} />
            </div>
            <div className="exposure-modal-footer">
                <Button type="primary" className="kyc-primary-button" onClick={submit}>Submit</Button>
            </div>
        </>
    );
}

export function AssignModal({ action, record, onApply, onClose }) {
    return (
        <CaseModal open={Boolean(action)} title={`${action ?? ""} Case`} width={670} onCancel={onClose}>
            {action && <AssignForm action={action} record={record} onApply={onApply} />}
        </CaseModal>
    );
}

export function CaseDetailsModal({ row, name, onClose }) {
    return (
        <CaseModal open={Boolean(row)} title="Case Details" width={1010} onCancel={onClose}>
            {row && (
                <>
                    <h2 className="case-modal-title">{row.caseId}</h2>
                    <p className="case-modal-name">{name}</p>
                    <Descriptions column={1} size="small" className="case-modal-info">
                        {[["Case Status", row.status], ["Sub Status", row.subStatus], ["Created Date", row.createdDate], ["Completed Date", row.completedDate ?? "-"], ["Assignee", row.assignee ?? "-"]]
                            .map(([label, value]) => <Descriptions.Item key={label} label={label}>{value}</Descriptions.Item>)}
                    </Descriptions>
                </>
            )}
        </CaseModal>
    );
}

const HEADLINE_COLUMNS = [
    { key: "headlineId", title: "Headline ID", width: 160 },
    { key: "type", title: "Headline Type", width: 180 },
    {
        key: "title",
        title: "Link",
        width: 160,
        render: (title) => <Tooltip title={title}><LinkOutlined className="case-link" aria-label={title} /></Tooltip>,
    },
    { key: "status", title: "Status", width: 160, render: (value) => <Tag className={`case-tag case-tag-${value.toLowerCase()}`}>{value}</Tag> },
    { key: "published", title: "Published Date", width: 160 },
];

export function HeadlineModal({ match, onClose }) {
    return (
        <CaseModal open={Boolean(match)} title="Headline Details" width={1010} onCancel={onClose}>
            {match && <CaseTable name="headlines" columns={HEADLINE_COLUMNS} rows={getHeadlines(match)} />}
        </CaseModal>
    );
}
