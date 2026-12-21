import { Button, Modal } from "antd";
import "../KycScreening/UboMatchSelection/UboConfirmModal.scss";
import "./BatchConfirmModal.scss";

// Figma V2.0.1 "Archive" / "Unarchive" (500x260): "Are you sure you want to
// archive [File Name]?" with No / Yes. action: "archive" | "unarchive".
export default function BatchConfirmModal({ action, fileName, onNo, onYes }) {
    const title = action === "archive" ? "Archive" : "Unarchive";

    return (
        <Modal
            visible={Boolean(action)}
            title={title}
            width={500}
            centered
            closable={false}
            footer={null}
            onCancel={onNo}
            wrapClassName="ubo-confirm-modal batch-confirm-modal"
        >
            <p className="ubo-confirm-modal-text batch-confirm-modal-text">
                Are you sure you want to
                {" "}
                <strong>{action}</strong>
                {" "}
                {fileName}
                ?
            </p>
            <div className="ubo-confirm-modal-buttons">
                <Button className="kyc-secondary-button" onClick={onNo}>No</Button>
                <Button type="primary" className="kyc-primary-button" onClick={onYes}>Yes</Button>
            </div>
        </Modal>
    );
}
