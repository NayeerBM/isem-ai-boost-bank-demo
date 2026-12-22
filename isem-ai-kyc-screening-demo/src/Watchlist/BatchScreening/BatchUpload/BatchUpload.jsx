import { useState } from "react";
import { Button, message } from "antd";
import { useNavigate, useSearchParams } from "react-router-dom";
import LinkButton from "../../../components/LinkButton";
import { BATCH_SCREENING_PATH } from "../../../routePaths";
import { withQuery } from "../../../utils/withQuery";
import { ACTION_DELAY } from "../../../hooks/useLoading";
import { addUploadedBatch, BATCH_TABS } from "../batchScreeningData";
import { ChoiceGroup, DoneCard, ErrorCard, FileDrop, StepProgress, UploadSection } from "./UploadParts";
import { dropBadFiles, findFileErrors } from "./uploadCheck";

const STEPS = ["Upload Type", "Upload File", "Validation"];
const SCREEN_TYPES = ["Company", "Watchlist", "No Screening"];
const OUTPUT_TYPES = ["File", "System", "Both"];
const TEMPLATE_NOTE = "Template file is downloadable on the overview page.";

export default function BatchUpload() {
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

    const save = () => {
        setSaving(true);
        setTimeout(validate, ACTION_DELAY);
    };

    const validate = () => {
        setSaving(false);
        setErrors(findFileErrors(files));
        setStep(2);
    };

    const backToMain = () => {
        addUploadedBatch(tab, files.map((file) => ({ name: file.name, size: file.size, source: outputType })));
        message.success("Successfully added.");
        navigate(listPath);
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
                    <UploadSection title="Upload Type" note={TEMPLATE_NOTE}>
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
                    </UploadSection>
                    <div className="batch-upload-buttons">
                        <LinkButton className="kyc-secondary-button" to={listPath}>Cancel</LinkButton>
                        <Button type="primary" className="kyc-primary-button" onClick={() => setStep(1)}>Next</Button>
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
                        <Button type="primary" className="kyc-primary-button" disabled={!files.length} loading={saving} onClick={save}>Save</Button>
                    </div>
                </>
            )}

            {step === 2 && !errors.length && (
                <DoneCard text="Batch Screening has been submitted." onBack={backToMain} />
            )}

            {step === 2 && errors.length > 0 && (
                <ErrorCard errors={errors} onRevise={revise} />
            )}
        </div>
    );
}
