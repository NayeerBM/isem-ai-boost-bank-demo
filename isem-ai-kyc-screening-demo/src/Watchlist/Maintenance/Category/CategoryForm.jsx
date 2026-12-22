import { useState } from "react";
import { Button, Input, InputNumber, message, Modal, Select, Switch } from "antd";
import { CheckOutlined, CloseOutlined } from "@ant-design/icons";
import { DoneCard, StepProgress, UploadSection } from "../../BatchScreening/BatchUpload/UploadParts";
import { ACTION_DELAY } from "../../../hooks/useLoading";
import { ALL_PEP, ALL_SIC, PEP_LIST, SANCTION_LIST, saveCategory, SIC_LIST } from "../maintenanceData";
import "../../KycScreening/UboMatchSelection/UboConfirmModal.scss";

const EMPTY = { number: null, description: "", pep: [], sic: [], sanction: [] };

const keepAll = (list, all) => {
    if (list.at(-1) === all) return [all];
    return list.length > 1 ? list.filter((item) => item !== all) : list;
};

function MultiSelect({ id, label, options, ...props }) {
    return (
        <div className="kyc-field">
            <label className="text-label" htmlFor={id}>{label}</label>
            <Select
                id={id}
                className="kyc-select category-select"
                popupClassName="kyc-select-dropdown category-select-dropdown"
                mode="multiple"
                showArrow
                allowClear
                placeholder="Please Select"
                clearIcon={<CloseOutlined />}
                menuItemSelectedIcon={<CheckOutlined />}
                options={options.map((value) => ({ value, label: value }))}
                {...props}
            />
        </div>
    );
}

export default function CategoryForm({ row, onClose }) {
    const editing = Boolean(row);
    const [step, setStep] = useState(0);
    const [values, setValues] = useState(row ?? EMPTY);
    const [suspended, setSuspended] = useState(true);
    const [warning, setWarning] = useState(false);
    const [saving, setSaving] = useState(false);
    const update = (next) => setValues((current) => ({ ...current, ...next }));

    const allSic = values.sic.includes(ALL_SIC);
    const allPep = values.pep.includes(ALL_PEP);

    const changeSic = (list) => {
        if (list.at(-1) === ALL_SIC && values.sanction.length) setWarning(true);
        else update({ sic: keepAll(list, ALL_SIC) });
    };

    const save = () => {
        if (!values.number) message.error("Please input Filtering Number.");
        else if (!values.description.trim()) message.error("Please input Filtering Description.");
        else if (!values.pep.length && !values.sic.length && !values.sanction.length) {
            message.error("Please add at least one filtering for this template.");
        } else {
            setSaving(true);
            setTimeout(() => {
                setSaving(false);
                if (saveCategory(values, editing)) setStep(1);
                else message.error("Filtering Number already exists.");
            }, ACTION_DELAY);
        }
    };

    return (
        <div className="maintenance-page">
            <StepProgress steps={[editing ? "Update Record" : "Add New Record", "Validation"]} step={step} />
            {step === 1 && <DoneCard text="Category maintenance has been submitted." onBack={onClose} />}
            {step === 0 && (
                <>
                    <UploadSection
                        title="Exclusion Category List"
                        note="For EOD Watchlist Screening and applicable to Dow Jones watchlist provider only"
                    >
                        <div className="kyc-field">
                            <label className="text-label" htmlFor="category-number">Filtering No.</label>
                            <InputNumber
                                id="category-number"
                                className="kyc-input-number"
                                min={1}
                                controls={false}
                                disabled={editing}
                                value={values.number}
                                onChange={(number) => update({ number })}
                            />
                        </div>
                        <div className="kyc-field">
                            <label className="text-label" htmlFor="category-description">Filtering Description</label>
                            <Input
                                id="category-description"
                                className="kyc-input"
                                value={values.description}
                                onChange={(event) => update({ description: event.target.value })}
                            />
                        </div>
                        <MultiSelect
                            id="category-pep"
                            label="Politically Exposed Person (PEP)"
                            options={allSic ? PEP_LIST.filter((item) => item !== ALL_PEP) : PEP_LIST}
                            value={values.pep}
                            onChange={(list) => update({ pep: keepAll(list, ALL_PEP) })}
                        />
                        <MultiSelect
                            id="category-sic"
                            label="Special Interest Category (SIC)"
                            options={allPep ? SIC_LIST.filter((item) => item !== ALL_SIC) : SIC_LIST}
                            value={values.sic}
                            open={warning ? false : undefined}
                            onChange={changeSic}
                        />
                        <MultiSelect
                            id="category-sanction"
                            label="Sanction List"
                            disabled={allSic}
                            options={SANCTION_LIST.filter((item) => suspended || item.current).map((item) => item.name)}
                            value={values.sanction}
                            onChange={(sanction) => update({ sanction })}
                        />
                        <div className="category-suspended">
                            <Switch id="category-suspended" className="kyc-switch" disabled={allSic} checked={suspended} onChange={setSuspended} />
                            <label htmlFor="category-suspended">Display Suspended List</label>
                        </div>
                    </UploadSection>
                    <div className="batch-upload-buttons">
                        <Button className="kyc-secondary-button" onClick={onClose}>Cancel</Button>
                        <Button type="primary" className="kyc-primary-button" loading={saving} onClick={save}>Save</Button>
                    </div>
                </>
            )}
            <Modal
                open={warning}
                title="Warning"
                width={500}
                centered
                closable={false}
                footer={null}
                onCancel={() => setWarning(false)}
                wrapClassName="ubo-confirm-modal"
            >
                <p className="ubo-confirm-modal-text">
                    Screening against
                    {" "}
                    <strong>All Special Interest Category List</strong>
                    {" "}
                    will not require manual sub-filters for the
                    {" "}
                    <strong>Sanction List</strong>
                    . The filtering applied under the sanction list will be automatically cleared.
                </p>
                <div className="ubo-confirm-modal-buttons">
                    <Button className="kyc-secondary-button" onClick={() => setWarning(false)}>Cancel</Button>
                    <Button
                        type="primary"
                        className="kyc-primary-button"
                        onClick={() => {
                            update({ sic: [ALL_SIC], sanction: [] });
                            setWarning(false);
                        }}
                    >
                        Continue
                    </Button>
                </div>
            </Modal>
        </div>
    );
}
