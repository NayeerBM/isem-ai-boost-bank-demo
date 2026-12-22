import { Button, Radio, Steps, Tooltip, Upload } from "antd";
import DataTable from "../../../components/DataTable/DataTable";
import {
    DeleteIcon,
    InfoCircleIcon,
    StepDoneIcon,
    UploadDoneIcon,
    UploadErrorIcon,
    UploadPicIcon,
} from "../../../assets/SVGIcon/SVGLogo";
import "../../KycScreening/KycSearch/KycSearch.scss";
import "../../KycScreening/UboMatchSelection/UboMatchSelection.scss";
import "../../KycScreening/KycHistory/KycHistory.scss";
import "./BatchUpload.scss";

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

export function StepProgress({ steps, step }) {
    return (
        <Steps
            className="batch-progress"
            current={step}
            progressDot={(_, { status }) => (status === "finish"
                ? <StepDoneIcon className="batch-progress-dot" />
                : <span className="batch-progress-dot" />)}
            items={steps.map((title) => ({ title }))}
        />
    );
}

export function ChoiceGroup({ id, label, info, options, value, onChange }) {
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
            <Radio.Group
                className="batch-choice-options"
                aria-labelledby={id}
                optionType="button"
                buttonStyle="solid"
                options={options}
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
}

export function UploadSection({ title, children, note }) {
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

export function FileDrop({ files, onChange }) {
    return (
        <div className="kyc-upload batch-upload-files">
            <Upload.Dragger
                className="kyc-upload-drop"
                accept=".xlsx"
                multiple
                showUploadList={false}
                beforeUpload={(file) => {
                    if (file.name.toLowerCase().endsWith(".xlsx")) {
                        onChange((list) => [...list, file]);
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
                            onClick={() => onChange((list) => list.filter((item) => item.uid !== file.uid))}
                        >
                            <DeleteIcon />
                        </Button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function DoneCard({ text, buttonLabel = "Back to Main", onBack }) {
    return (
        <div className="batch-result">
            <UploadDoneIcon className="batch-result-icon" />
            <h2 className="batch-result-title">All Done!</h2>
            <p className="batch-result-text">{text}</p>
            <Button type="primary" className="kyc-primary-button batch-result-button" onClick={onBack}>
                {buttonLabel}
            </Button>
        </div>
    );
}

export function ErrorCard({ errors, onRevise }) {
    return (
        <div className="batch-result batch-result-error">
            <UploadErrorIcon className="batch-result-icon" />
            <h2 className="batch-result-title">Error Found</h2>
            <p className="batch-result-text">
                The batch upload failed. The error(s) listed below has been found in the following files.
                You may need to rectify the errors and do another upload attempt.
            </p>
            <DataTable
                className="kyc-history-table batch-error-table"
                columns={ERROR_COLUMNS}
                dataSource={errors}
                tableLayout="fixed"
                pagination={false}
            />
            <Button type="primary" className="kyc-primary-button batch-result-button" onClick={onRevise}>
                Revise Upload
            </Button>
        </div>
    );
}
