import { Button, Modal } from "antd";
import "./UboConfirmModal.scss";

// Confirmation (Figma "Confirmation", 500x300): shown by Proceed on Match Selection.
// Change closes it; the close icon is hidden in Figma, so there is none here.
export default function UboConfirmModal({ open, onChange, onProceed }) {
    return (
        <Modal
            visible={open}
            title="Confirmation"
            width={500}
            centered
            closable={false}
            footer={null}
            onCancel={onChange}
            wrapClassName="ubo-confirm-modal"
        >
            <p className="ubo-confirm-modal-text">
                Please ensure the
                {" "}
                <strong>company record</strong>
                {" "}
                and
                {" "}
                <strong>document type</strong>
                {" "}
                you have
                selected are correct. The credit amount will be deducted from service provider's credit pool.
            </p>
            <div className="ubo-confirm-modal-buttons">
                <Button className="kyc-secondary-button" onClick={onChange}>Change</Button>
                <Button type="primary" className="kyc-primary-button" onClick={onProceed}>Proceed</Button>
            </div>
        </Modal>
    );
}
