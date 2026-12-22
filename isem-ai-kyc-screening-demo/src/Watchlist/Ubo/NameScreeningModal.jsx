import { useState } from "react";
import { Button, Modal } from "antd";
import { ConfirmAlertIcon, ModalCloseIcon } from "../../assets/SVGIcon/SVGLogo";
import SearchInput from "../../components/SearchInput";
import { StepProgress } from "../BatchScreening/BatchUpload/UploadParts";
import PeopleTables from "./PeopleTables";
import { getPeople } from "./uboData";
import "../InternalUpload/IngestFile/IngestFile.scss";
import "./Ubo.scss";

const getSteps = (step) => [step ? "Directors & Officers" : "Select Record", "Preview", "Confirmation"];

function ScreeningSteps({ record, toCase, onProceed }) {
    const [step, setStep] = useState(0);
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState(() => getPeople(record).map((row) => row.key));

    return (
        <>
            <StepProgress steps={getSteps(step)} step={step} />

            {step === 0 && (
                <PeopleTables
                    record={record}
                    type="checkbox"
                    query={query}
                    selected={selected}
                    onSelect={setSelected}
                    actions={<SearchInput aria-label="Search records" value={query} onSearch={setQuery} />}
                />
            )}
            {step === 1 && <PeopleTables boxed record={record} only={selected} />}
            {step === 2 && (
                <div className="ubo-screening-confirm">
                    <ConfirmAlertIcon />
                    <h3>Confirmation</h3>
                    <p>
                        {"You are about to perform a name screening on "}
                        <strong>{`${selected.length} selected records`}</strong>
                        {toCase
                            ? (
                                    <>
                                        {" and will be added into the Case Detail under "}
                                        <strong>UBO Flags</strong>
                                        {" tab."}
                                    </>
                                )
                            : ". How would you like to proceed?"}
                    </p>
                </div>
            )}

            <div className="ubo-modal-buttons">
                {step > 0 && <Button className="kyc-secondary-button" onClick={() => setStep(step - 1)}>Back</Button>}
                <Button
                    type="primary"
                    className="kyc-primary-button"
                    disabled={!selected.length}
                    onClick={() => (step === 2 ? onProceed(selected) : setStep(step + 1))}
                >
                    {step === 2 ? "Proceed" : "Next"}
                </Button>
            </div>
        </>
    );
}

export default function NameScreeningModal({ open, onClose, ...props }) {
    return (
        <Modal
            open={open}
            title="Name Screening"
            width={1010}
            centered
            destroyOnClose
            footer={null}
            closeIcon={<ModalCloseIcon />}
            onCancel={onClose}
            className="ingest-modal ubo-screening-modal"
        >
            <ScreeningSteps {...props} />
        </Modal>
    );
}
