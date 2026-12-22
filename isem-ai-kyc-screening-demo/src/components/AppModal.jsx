import { Modal } from "antd";
import { ModalCloseIcon } from "../assets/SVGIcon/SVGLogo";
import "../Watchlist/InternalUpload/IngestFile/IngestFile.scss";

export default function AppModal({ width = 500, className = "", children, ...props }) {
    return (
        <Modal
            width={width}
            centered
            footer={null}
            closeIcon={<ModalCloseIcon />}
            className={`ingest-modal ${className}`}
            {...props}
        >
            {children}
        </Modal>
    );
}
