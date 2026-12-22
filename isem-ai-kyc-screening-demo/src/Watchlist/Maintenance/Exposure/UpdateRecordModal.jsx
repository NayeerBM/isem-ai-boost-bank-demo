import { useState } from "react";
import { Button, Input, message, Select } from "antd";
import AppModal from "../../../components/AppModal";
import RichText from "../../../components/RichText/RichText";
import { ACTION_DELAY } from "../../../hooks/useLoading";
import { toOptions } from "../../../utils/toOptions";
import { plainText } from "../../../utils/plainText";
import { EXPOSURES } from "../maintenanceData";
import "../../KycScreening/KycSearch/KycSearch.scss";

function UpdateForm({ row, onSave }) {
    const [values, setValues] = useState({
        findings: row.findings === "-" ? "" : row.findings,
        exposure: row.exposure,
        justification: row.justification,
    });
    const [saving, setSaving] = useState(false);
    const update = (next) => setValues((current) => ({ ...current, ...next }));

    const save = () => {
        if (!plainText(values.justification)) {
            message.error("Please input Justification.");
            return;
        }
        setSaving(true);
        setTimeout(() => {
            onSave({ ...values, findings: values.findings.trim() || "-" });
            message.success("Updated successfully.");
        }, ACTION_DELAY);
    };

    return (
        <>
            <div className="exposure-modal-row">
                <label className="text-label" htmlFor="exposure-findings">Findings</label>
                <Input
                    id="exposure-findings"
                    className="kyc-input"
                    value={values.findings}
                    onChange={(event) => update({ findings: event.target.value })}
                />
            </div>
            <div className="exposure-modal-row">
                <label className="text-label" htmlFor="exposure-exposure">Exposure</label>
                <Select
                    id="exposure-exposure"
                    className="kyc-select"
                    popupClassName="kyc-select-dropdown"
                    placeholder="Please Select"
                    options={toOptions(EXPOSURES)}
                    value={values.exposure}
                    onChange={(exposure) => update({ exposure })}
                />
            </div>
            <div className="exposure-modal-row">
                <span className="text-label">Justification</span>
                <RichText value={values.justification} onChange={(justification) => update({ justification })} />
            </div>
            <div className="exposure-modal-footer">
                <Button type="primary" className="kyc-primary-button" loading={saving} onClick={save}>Save</Button>
            </div>
        </>
    );
}

export default function UpdateRecordModal({ row, onSave, onClose }) {
    return (
        <AppModal
            open={Boolean(row)}
            title="Update Record"
            width={670}
            destroyOnClose
            onCancel={onClose}
        >
            {row && <UpdateForm key={row.key} row={row} onSave={onSave} />}
        </AppModal>
    );
}
