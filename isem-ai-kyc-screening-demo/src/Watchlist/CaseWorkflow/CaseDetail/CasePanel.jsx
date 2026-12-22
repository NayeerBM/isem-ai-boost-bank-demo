import { useState } from "react";
import { Button, Input, message, Modal, Steps, Switch, Tag, Upload } from "antd";
import {
    ChevronRightIcon,
    DownloadAllIcon,
    FileDeleteIcon,
    FileDownloadIcon,
    PinIcon,
    PreliminaryIcon,
    SparkleIcon,
    StepDoneIcon,
    SummaryFlagIcon,
    SummaryFolderIcon,
    SummaryProgressIcon,
    ViewIcon,
} from "../../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../../components/ActionButton";
import { downloadFile } from "../../../utils/downloadFile";
import { CURRENT_USER, getLogs } from "../caseWorkflowData";

const PROGRESS = { "Unassigned": 0, "In Progress": 1, "Closed": 4 };
const FIRST_FILES = [
    { key: "statement", name: "Client's Bank Statement Aug 2024", info: "Uploaded by abdullah · 31-08-2024" },
    { key: "quarter", name: "Client's Bank Statements Q1-Q3", info: "Uploaded by abdullah · 30-09-2024", pinned: true },
];

function timeNow() {
    const now = new Date();
    const pad = (value) => String(value).padStart(2, "0");
    const hour = now.getHours() % 12 || 12;
    const half = now.getHours() < 12 ? "am" : "pm";
    return `${pad(now.getDate())}-${pad(now.getMonth() + 1)}-${now.getFullYear()} ${pad(hour)}:${pad(now.getMinutes())}${half}`;
}

function Summary({ record }) {
    const [open, setOpen] = useState(true);

    return (
        <section className="case-summary">
            <h3 className="case-panel-title">
                Case Summary
                <Switch size="small" aria-label="Show case summary" checked={open} onChange={setOpen} />
            </h3>
            {open && (
                <>
                    <dl className="case-totals">
                        <div>
                            <dt>
                                <SummaryFolderIcon />
                                Total Case Created
                            </dt>
                            <dd>1,230</dd>
                        </div>
                        <div>
                            <dt>
                                <SummaryFlagIcon />
                                Total Red Flags
                            </dt>
                            <dd>39,000</dd>
                        </div>
                    </dl>
                    <p className="case-progress-label">
                        <SummaryProgressIcon />
                        Progress
                    </p>
                    <Steps
                        className="case-progress"
                        size="small"
                        current={PROGRESS[record.status]}
                        progressDot={(_, { status }) => (status === "finish"
                            ? <StepDoneIcon className="case-progress-dot" />
                            : <span className="case-progress-dot" />)}
                        items={Array.from({ length: 5 }, () => ({}))}
                    />
                </>
            )}
        </section>
    );
}

function AiSummary({ record }) {
    const [open, setOpen] = useState(true);
    const [full, setFull] = useState(false);
    const summary = (
        <>
            <strong>Observation:</strong>
            {` Client has been flagged by GR001 in the last 2 months; the case has been open for ${record.osDays} day(s). `}
            {"Client's change in behaviour score is 80 which is classified as medium. Name and date of birth should be checked against the matched records before a decision is made."}
        </>
    );
    const tag = (
        <Tag className="case-ai-tag">
            <PreliminaryIcon />
            Preliminary Feature
        </Tag>
    );

    return (
        <section className="case-ai">
            <h3 className="case-panel-title">
                <SparkleIcon />
                AI Investigation Summary
                <Switch size="small" aria-label="Show AI summary" checked={open} onChange={setOpen} />
            </h3>
            {open && (
                <>
                    <p className="case-ai-short">{summary}</p>
                    <Button type="primary" className="case-ai-more" onClick={() => setFull(true)}>Read More</Button>
                    {tag}
                </>
            )}
            <Modal
                className="ingest-modal case-ai-modal"
                open={full}
                width="80%"
                footer={null}
                closable={false}
                destroyOnClose
                onCancel={() => setFull(false)}
                title={(
                    <div className="case-ai-modal-title">
                        <SparkleIcon />
                        AI Investigation Summary
                        {tag}
                    </div>
                )}
            >
                <p>{summary}</p>
            </Modal>
        </section>
    );
}

function LogText({ text }) {
    const [full, setFull] = useState(false);
    if (text.length < 40) return text;
    return (
        <>
            {full ? text : "..."}
            <Button type="link" className="case-text-link case-log-more" onClick={() => setFull(!full)}>{full ? "Show Less" : "Read More"}</Button>
        </>
    );
}

function ActivityLogs({ record }) {
    const [comments, setComments] = useState([]);
    const [text, setText] = useState("");
    const [all, setAll] = useState(false);
    const logs = [...comments, ...getLogs(record)];
    const shown = all ? logs : logs.slice(0, 2);

    const send = () => {
        setComments((list) => [
            { key: `comment-${list.length}`, user: CURRENT_USER, text: "Added a comment", details: [["Comment", text.trim()]], time: timeNow() },
            ...list,
        ]);
        setText("");
        message.success("Successfully added justification");
    };

    return (
        <section className="case-logs">
            <h3 className="case-panel-title">Activity Logs</h3>
            <Button type="link" className={`case-text-link case-show-more${all ? " case-show-more-open" : ""}`} onClick={() => setAll(!all)}>
                <ChevronRightIcon />
                <span>{all ? "Collapse All" : "Show More"}</span>
            </Button>
            <ul className="case-log-list">
                {shown.map((log) => (
                    <li key={log.key}>
                        <strong>{log.user}</strong>
                        <span>{log.text}</span>
                        {log.details.length > 0 && (
                            <div className="case-log-details">
                                {log.details.map(([label, value]) => (
                                    <div key={label}>
                                        <strong>{`${label}: `}</strong>
                                        <LogText text={value} />
                                    </div>
                                ))}
                            </div>
                        )}
                        <small>{log.time}</small>
                    </li>
                ))}
            </ul>
            <div className="case-comment">
                <Input.TextArea
                    autoSize={{ minRows: 1, maxRows: 6 }}
                    placeholder="Write a comment..."
                    aria-label="Write a comment"
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                />
                <Button type="primary" className="case-comment-send" disabled={!text.trim()} onClick={send}>Send</Button>
            </div>
        </section>
    );
}

function Files() {
    const [files, setFiles] = useState(FIRST_FILES);
    const save = (file) => downloadFile(`${file.name}.txt`, `${file.name}\n${file.info}`);

    return (
        <section className="case-logs">
            <h3 className="case-panel-title">
                Files
                <Button type="link" className="case-text-link case-download-all" disabled={!files.length} onClick={() => files.forEach(save)}>
                    <DownloadAllIcon />
                    <span>Download All</span>
                </Button>
            </h3>
            <ul className="case-log-list case-file-list">
                {files.map((file) => (
                    <li key={file.key}>
                        <div>
                            {file.pinned && (
                                <span className="case-file-pin">
                                    <PinIcon />
                                    Pinned from Messenger
                                </span>
                            )}
                            <span>{file.name}</span>
                            <small>{file.info}</small>
                        </div>
                        <div className="case-file-actions">
                            <ActionButton
                                label={`View ${file.name}`}
                                tip="View"
                                onClick={() => message.info("No preview is available for this file. Please download to view.")}
                            >
                                <ViewIcon />
                            </ActionButton>
                            <ActionButton label={`Download ${file.name}`} tip="Download" onClick={() => save(file)}><FileDownloadIcon /></ActionButton>
                            {!file.pinned && (
                                <ActionButton
                                    label={`Delete ${file.name}`}
                                    tip="Delete"
                                    onClick={() => {
                                        setFiles((list) => list.filter((item) => item.key !== file.key));
                                        message.success("File successfully deleted");
                                    }}
                                >
                                    <FileDeleteIcon />
                                </ActionButton>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
            <Upload
                className="case-upload"
                showUploadList={false}
                beforeUpload={(file) => {
                    setFiles((list) => [
                        { key: file.uid, name: file.name, info: `Uploaded by ${CURRENT_USER} · ${timeNow().slice(0, 10)}` },
                        ...list,
                    ]);
                    message.success("File(s) successfully uploaded");
                    return false;
                }}
            >
                <Button type="primary" className="case-upload-button">Upload File</Button>
            </Upload>
        </section>
    );
}

export default function CasePanel({ record, view }) {
    return (
        <aside className="case-panel" aria-label="Case summary">
            <Summary record={record} />
            <AiSummary record={record} />
            {view === "files" ? <Files /> : <ActivityLogs record={record} />}
        </aside>
    );
}
