import { Button, Radio, Result, Steps, Tooltip } from "antd";
import FileDrop from "../../../components/FileDrop";
import DataTable from "../../../components/DataTable/DataTable";
import {
    InfoCircleIcon,
    StepDoneIcon,
    UploadDoneIcon,
    UploadErrorIcon,
} from "../../../assets/SVGIcon/SVGLogo";
import { column } from "../../../utils/tableColumns";
import { TEMPLATE_NOTE } from "./uploadText";
import "../../KycScreening/KycSearch/KycSearch.scss";
import "../../KycScreening/UboMatchSelection/UboMatchSelection.scss";
import "../../KycScreening/KycHistory/KycHistory.scss";
import "./BatchUpload.scss";

const ERROR_COLUMNS = [column("fileName", "File Name", 205), column("message", "Message")];

export function StepProgress({ steps, step }) {
    return (
        <Steps
            className="batch-progress"
            current={step}
            labelPlacement="vertical"
            items={steps.map((title, index) => ({
                title,
                icon: index < step ? <StepDoneIcon className="batch-progress-dot" /> : <span className="batch-progress-dot" />,
            }))}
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

export function UploadFileSection({ files, onChange }) {
    return (
        <UploadSection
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
            <FileDrop
                className="batch-upload-files"
                files={files}
                formats={[".xlsx"]}
                hint="Only .xlsx format is allowed"
                onChange={onChange}
            />
        </UploadSection>
    );
}

export function DoneCard({ text, buttonLabel = "Back to Main", onBack }) {
    return (
        <Result
            className="batch-result"
            icon={<UploadDoneIcon />}
            title="All Done!"
            subTitle={text}
            extra={<Button type="primary" className="kyc-primary-button batch-result-button" onClick={onBack}>{buttonLabel}</Button>}
        />
    );
}

export function ErrorCard({ errors, onRevise }) {
    return (
        <Result
            className="batch-result"
            icon={<UploadErrorIcon />}
            title="Error Found"
            subTitle="The batch upload failed. The error(s) listed below has been found in the following files. You may need to rectify the errors and do another upload attempt."
            extra={(
                <>
                    <DataTable
                        className="kyc-history-table batch-error-table"
                        columns={ERROR_COLUMNS}
                        dataSource={errors}
                        tableLayout="fixed"
                        pagination={false}
                    />
                    <Button type="primary" className="kyc-primary-button batch-result-button" onClick={onRevise}>Revise Upload</Button>
                </>
            )}
        />
    );
}
