import { Modal } from "antd";
import { ModalCloseIcon } from "../../assets/icons/SVGLogo";

export default function AppModal({ width = 500, className = "", children, ...props }) {
    return (
        <Modal
            width={width}
            centered
            footer={null}
            closeIcon={<ModalCloseIcon />}
            className={`app-modal ${className}`}
            {...props}
        >
            {children}
        </Modal>
    );
}
