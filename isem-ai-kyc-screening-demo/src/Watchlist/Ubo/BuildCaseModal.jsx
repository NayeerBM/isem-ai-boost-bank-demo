import { useState } from "react";
import { Button, Modal, Radio } from "antd";
import { useNavigate } from "react-router-dom";
import { ModalCloseIcon } from "../../assets/SVGIcon/SVGLogo";
import SearchInput from "../../components/SearchInput";
import { CASE_DETAIL_PATH } from "../../routePaths";
import { withQuery } from "../../utils/withQuery";
import { addCase } from "../CaseWorkflow/caseWorkflowData";
import PeopleTables from "./PeopleTables";
import { getPeople } from "./uboData";
import "../BatchScreening/BatchUpload/BatchUpload.scss";
import "../InternalUpload/IngestFile/IngestFile.scss";
import "./Ubo.scss";

const SUBJECTS = [{ value: "company", label: "This Company" }, { value: "entity", label: "Individual Entity" }];

function SubjectStep({ onNext }) {
    const [subject, setSubject] = useState("company");

    return (
        <div className="ubo-build-subject">
            <p id="ubo-build-subject">Who is the subject of the case?</p>
            <Radio.Group
                className="batch-choice-options"
                aria-labelledby="ubo-build-subject"
                optionType="button"
                buttonStyle="solid"
                options={SUBJECTS}
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
            />
            <Button type="primary" className="kyc-primary-button" onClick={() => onNext(subject)}>Next</Button>
        </div>
    );
}

function EntityStep({ record, person, onBack, onBuild }) {
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState(person ? [person] : []);

    return (
        <>
            <PeopleTables
                record={record}
                type="radio"
                query={query}
                selected={selected}
                onSelect={setSelected}
                actions={<SearchInput aria-label="Search entities" value={query} onSearch={setQuery} />}
            />
            <div className="ubo-modal-buttons">
                {onBack && <Button className="kyc-secondary-button" onClick={onBack}>Back</Button>}
                <Button
                    type="primary"
                    className="kyc-primary-button"
                    disabled={!selected.length}
                    onClick={() => onBuild({ name: getPeople(record).find((row) => row.key === selected[0]).name })}
                >
                    {onBack ? "Next" : "Proceed"}
                </Button>
            </div>
        </>
    );
}

// `ubo` is what a company case keeps; without it (already inside a company case) only a person can be the subject.
export default function BuildCaseModal({ open, record, person, ubo, onClose }) {
    const navigate = useNavigate();
    const [entity, setEntity] = useState(false);
    const choosing = Boolean(ubo) && !entity;

    const build = (values) => {
        const { caseId } = addCase(values);
        onClose();
        navigate(withQuery(CASE_DETAIL_PATH, { caseId }));
    };

    return (
        <Modal
            open={open}
            title="Build Case"
            width={choosing ? 500 : 1010}
            centered
            destroyOnClose
            footer={null}
            closeIcon={<ModalCloseIcon />}
            onCancel={onClose}
            afterClose={() => setEntity(false)}
            className="ingest-modal ubo-build-modal"
        >
            {choosing
                ? <SubjectStep onNext={(subject) => (subject === "entity" ? setEntity(true) : build({ name: record.name, ubo }))} />
                : <EntityStep record={record} person={person} onBack={ubo && (() => setEntity(false))} onBuild={build} />}
        </Modal>
    );
}
