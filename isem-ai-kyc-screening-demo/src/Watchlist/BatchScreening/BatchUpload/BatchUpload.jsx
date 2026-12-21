import { useState } from "react";
import { Button, message, Table, Tooltip, Upload } from "antd";
import { useNavigate, useSearchParams } from "react-router-dom";
import LinkButton from "../../../components/LinkButton";
import {
    DeleteIcon,
    InfoCircleIcon,
    StepDoneIcon,
    UploadDoneIcon,
    UploadErrorIcon,
    UploadPicIcon,
} from "../../../assets/SVGIcon/SVGLogo";
import { BATCH_SCREENING_PATH } from "../../../routePaths";
import { withQuery } from "../../../utils/withQuery";
import { ACTION_DELAY } from "../../../hooks/useLoading";
import { addUploadedBatch, BATCH_TABS } from "../batchScreeningData";
import "../../KycScreening/KycSearch/KycSearch.scss";
import "../../KycScreening/UboMatchSelection/UboMatchSelection.scss";
import "../../KycScreening/KycHistory/KycHistory.scss";
import "./BatchUpload.scss";

// Figma "Batch Screening > Upload" (87940:153754 / 153796 / 153884): Upload
// Type -> Upload File -> Validation. The error result uses Figma's "Internal
// Upload > Upload > Error" template, since Batch Screening has none.
const STEPS = ["Upload Type", "Upload File", "Validation"];
const SCREEN_TYPES = ["Company", "Watchlist", "No Screening"];
const OUTPUT_TYPES = ["File", "System", "Both"];
const TEMPLATE_NOTE = "Template file is downloadable on the overview page.";
// No validation service here: a file whose name has "error" in it fails, so
// both results can be shown.
const ERROR_MESSAGES = [
    "ADD_DEL_MODE is required.",
    "ADD_DEL_MODE expected values are 'ADD', 'DEL' or 'UPDATE'.",
];

function Progress({ step }) {
    return (
        <ol className="batch-progress" aria-label="Upload steps">
            {STEPS.map((label, index) => {
                const state = index < step ? "done" : index === step ? "current" : "next";
                return (
                    <li key={label} className={`batch-progress-step batch-progress-${state}`} aria-current={index === step ? "step" : undefined}>
                        {state === "done" ? <StepDoneIcon className="batch-progress-dot" /> : <span className="batch-progress-dot" />}
                        <span className="batch-progress-label">{label}</span>
                    </li>
                );
            })}
        </ol>
    );
}

// Three 150x46 choices, the chosen one filled #264886.
function ChoiceGroup({ id, label, info, options, value, onChange }) {
    return (
        <div className="batch-choice">
            <span id={id} className="batch-choice-label">
                {label}
                {info && (
                    <Tooltip title={info} placement="right" overlayClassName="batch-info-tooltip">
                        <Button type="text" className="kyc-info-button" aria-label={`About ${label}`}>
                            <InfoCircleIcon />
                        </Button>
                    </Tooltip>
                )}
            </span>
            <div className="batch-choice-options" role="radiogroup" aria-labelledby={id}>
                {options.map((option) => (
                    <Button
                        key={option}
                        type="text"
                        role="radio"
                        aria-checked={option === value}
                        className={`batch-choice-option${option === value ? " batch-choice-option-active" : ""}`}
                        onClick={() => onChange(option)}
                    >
                        {option}
                    </Button>
                ))}
            </div>
        </div>
    );
}

function Section({ title, children, note }) {
    return (
        <section className="batch-upload-section">
            <div className="batch-upload-intro">
                <h2 className="batch-upload-title">{title}</h2>
                <p className="batch-upload-note">{note}</p>
            </div>
            <div className="batch-upload-body">{children}</div>
        </section>
    );
}

const ERROR_COLUMNS = [
    {
        key: "fileName",
        dataIndex: "fileName",
        title: "File Name",
        width: 205,
        sorter: (a, b) => a.fileName.localeCompare(b.fileName),
    },
    {
        key: "message",
        dataIndex: "message",
        title: "Message",
        sorter: (a, b) => a.message.localeCompare(b.message),
    },
];

export default function BatchUpload() {
    // "?tab=name" uploads to Name Screening; Cancel and Back to Main return there.
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const tabParam = params.get("tab");
    const tab = BATCH_TABS.some((item) => item.key === tabParam) ? tabParam : BATCH_TABS[0].key;
    const listPath = withQuery(BATCH_SCREENING_PATH, tab === BATCH_TABS[0].key ? {} : { tab });

    const [step, setStep] = useState(0);
    const [screenType, setScreenType] = useState(SCREEN_TYPES[0]);
    const [outputType, setOutputType] = useState(OUTPUT_TYPES[0]);
    const [files, setFiles] = useState([]);
    const [errors, setErrors] = useState([]);
    const [saving, setSaving] = useState(false);

    // Like devtest, Save spins while the file is checked, then shows the result.
    const save = () => {
        setSaving(true);
        setTimeout(validate, ACTION_DELAY);
    };

    const validate = () => {
        setSaving(false);
        const found = files
            .filter((file) => file.name.toLowerCase().includes("error"))
            .flatMap((file) => ERROR_MESSAGES.map((message, index) => ({ key: `${file.uid}-${index}`, fileName: file.name, message })));
        setErrors(found);
        setStep(2);
    };

    const backToMain = () => {
        addUploadedBatch(tab, files.map((file) => ({ name: file.name, size: file.size, source: outputType })));
        message.success("Successfully added.");
        navigate(listPath);
    };

    const revise = () => {
        setFiles((list) => list.filter((file) => !file.name.toLowerCase().includes("error")));
        setErrors([]);
        setStep(1);
    };

    return (
        <div className="batch-upload">
            <Progress step={step} />

            {step === 0 && (
                <>
                    <Section title="Upload Type" note={TEMPLATE_NOTE}>
                        <ChoiceGroup
                            id="batch-screen-type"
                            label="Screen Type"
                            info="Company screens the uploaded companies' UBOs, Watchlist screens the names against the watchlist, No Screening only stores the file."
                            options={SCREEN_TYPES}
                            value={screenType}
                            onChange={setScreenType}
                        />
                        <ChoiceGroup
                            id="batch-output-type"
                            label="Output Type"
                            options={OUTPUT_TYPES}
                            value={outputType}
                            onChange={setOutputType}
                        />
                    </Section>
                    <div className="batch-upload-buttons">
                        <LinkButton className="kyc-secondary-button" to={listPath}>Cancel</LinkButton>
                        <Button type="primary" className="kyc-primary-button" onClick={() => setStep(1)}>Next</Button>
                    </div>
                </>
            )}

            {step === 1 && (
                <>
                    <Section
                        title="Upload File"
                        note={(
                            <>
                                Data uploaded must be in specific format for the upload process to be completed.
                                Large file size will require more time to be processed.
                                <br />
                                <br />
                                {TEMPLATE_NOTE}
                            </>
                        )}
                    >
                        <div className="kyc-upload batch-upload-files">
                            <Upload.Dragger
                                className="kyc-upload-drop"
                                accept=".xlsx"
                                multiple
                                showUploadList={false}
                                // Files stay in the browser; only .xlsx is taken, as Figma says.
                                beforeUpload={(file) => {
                                    if (file.name.toLowerCase().endsWith(".xlsx")) {
                                        setFiles((list) => [...list, file]);
                                    }
                                    return false;
                                }}
                            >
                                <div className="kyc-upload-content">
                                    <UploadPicIcon className="kyc-upload-pic" />
                                    <div className="kyc-upload-text">
                                        <strong>Upload File</strong>
                                        <span>Drop or Select your files here</span>
                                        <small>Only .xlsx format is allowed</small>
                                    </div>
                                </div>
                            </Upload.Dragger>
                            <ul className="kyc-upload-list">
                                {files.map((file) => (
                                    <li key={file.uid}>
                                        <span>{file.name}</span>
                                        <Button
                                            type="text"
                                            className="kyc-upload-delete"
                                            aria-label={`Remove ${file.name}`}
                                            onClick={() => setFiles((list) => list.filter((item) => item.uid !== file.uid))}
                                        >
                                            <DeleteIcon />
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Section>
                    <div className="batch-upload-buttons">
                        <Button className="kyc-secondary-button" onClick={() => setStep(0)}>Back</Button>
                        <Button type="primary" className="kyc-primary-button" disabled={!files.length} loading={saving} onClick={save}>Save</Button>
                    </div>
                </>
            )}

            {step === 2 && !errors.length && (
                <div className="batch-result">
                    <UploadDoneIcon className="batch-result-icon" />
                    <h2 className="batch-result-title">All Done!</h2>
                    <p className="batch-result-text">Batch Screening has been submitted.</p>
                    <Button type="primary" className="kyc-primary-button batch-result-button" onClick={backToMain}>
                        Back to Main
                    </Button>
                </div>
            )}

            {step === 2 && errors.length > 0 && (
                <div className="batch-result batch-result-error">
                    <UploadErrorIcon className="batch-result-icon" />
                    <h2 className="batch-result-title">Error Found</h2>
                    <p className="batch-result-text">
                        The batch upload failed. The error(s) listed below has been found in the following files.
                        You may need to rectify the errors and do another upload attempt.
                    </p>
                    <Table
                        className="kyc-history-table batch-error-table"
                        columns={ERROR_COLUMNS}
                        dataSource={errors}
                        tableLayout="fixed"
                        pagination={false}
                    />
                    <Button type="primary" className="kyc-primary-button batch-result-button" onClick={revise}>
                        Revise Upload
                    </Button>
                </div>
            )}
        </div>
    );
}
