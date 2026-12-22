import { useState } from "react";
import { Button, message, Select } from "antd";
import { useNavigate } from "react-router-dom";
import LinkButton from "../../../components/LinkButton";
import { ACTION_DELAY } from "../../../hooks/useLoading";
import { INTERNAL_UPLOAD_PATH } from "../../../routePaths";
import {
    ChoiceGroup,
    DoneCard,
    ErrorCard,
    FileDrop,
    StepProgress,
    UploadSection,
} from "../../BatchScreening/BatchUpload/UploadParts";
import { dropBadFiles, findFileErrors } from "../../BatchScreening/BatchUpload/uploadCheck";
import { addUploads, SOURCE_OPTIONS } from "../internalUploadData";

const STEPS = ["Upload Type", "Upload File", "Validation"];
const OUTPUT_TYPES = ["Database", "Scan"];
const TEMPLATE_NOTE = "Template file is downloadable on the overview page.";

export default function InternalUploadAdd() {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [source, setSource] = useState();
    const [output, setOutput] = useState(OUTPUT_TYPES[0]);
    const [files, setFiles] = useState([]);
    const [errors, setErrors] = useState([]);
    const [saving, setSaving] = useState(false);

    const next = () => {
        if (source) setStep(1);
        else message.error("Please select Source Type.");
    };

    const save = () => {
        if (!files.length) {
            message.error("Please select files to upload.");
            return;
        }
        setSaving(true);
        setTimeout(() => {
            setSaving(false);
            setErrors(findFileErrors(files));
            setStep(2);
        }, ACTION_DELAY);
    };

    const backToMain = () => {
        addUploads(source, files);
        navigate(INTERNAL_UPLOAD_PATH);
    };

    const revise = () => {
        setFiles(dropBadFiles);
        setErrors([]);
        setStep(1);
    };

    return (
        <div className="batch-upload">
            <StepProgress steps={STEPS} step={step} />

            {step === 0 && (
                <>
                    <UploadSection
                        title="Upload Type"
                        note={`Choose the screening and output types for your upload file. ${TEMPLATE_NOTE}`}
                    >
                        <div className="kyc-field">
                            <label className="text-label" htmlFor="internal-source">Source</label>
                            <Select
                                id="internal-source"
                                className="kyc-select"
                                popupClassName="kyc-select-dropdown"
                                placeholder="Please Select"
                                allowClear
                                options={SOURCE_OPTIONS.map((value) => ({ value, label: value }))}
                                value={source}
                                onChange={setSource}
                            />
                        </div>
                        <ChoiceGroup id="internal-output-type" label="Output Type" options={OUTPUT_TYPES} value={output} onChange={setOutput} />
                    </UploadSection>
                    <div className="batch-upload-buttons">
                        <LinkButton className="kyc-secondary-button" to={INTERNAL_UPLOAD_PATH}>Cancel</LinkButton>
                        <Button type="primary" className="kyc-primary-button" onClick={next}>Next</Button>
                    </div>
                </>
            )}

            {step === 1 && (
                <>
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
                        <FileDrop files={files} onChange={setFiles} />
                    </UploadSection>
                    <div className="batch-upload-buttons">
                        <Button className="kyc-secondary-button" onClick={() => setStep(0)}>Back</Button>
                        <Button type="primary" className="kyc-primary-button" loading={saving} onClick={save}>Upload</Button>
                    </div>
                </>
            )}

            {step === 2 && !errors.length && <DoneCard text="Internal upload has been submitted." onBack={backToMain} />}
            {step === 2 && errors.length > 0 && <ErrorCard errors={errors} onRevise={revise} />}
        </div>
    );
}
