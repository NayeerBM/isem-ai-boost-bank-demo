import { Button, Modal } from "antd";

export default function BatchConfirmModal({ action, fileName, onNo, onYes }) {
    const title = action ? action[0].toUpperCase() + action.slice(1) : "";

    return (
        <Modal
            visible={Boolean(action)}
            title={title}
            width={500}
            centered
            closable={false}
            footer={null}
            onCancel={onNo}
            wrapClassName="confirm-modal batch-confirm-modal"
        >
            <p className="confirm-modal-text batch-confirm-modal-text">
                Are you sure you want to
                {" "}
                <strong>{action}</strong>
                {" "}
                {fileName}
                ?
            </p>
            <div className="confirm-modal-buttons">
                <Button className="kyc-secondary-button" onClick={onNo}>No</Button>
                <Button type="primary" className="kyc-primary-button" onClick={onYes}>Yes</Button>
            </div>
        </Modal>
    );
}
