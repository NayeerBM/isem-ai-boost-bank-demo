import { Modal } from "antd";
import { ModalCloseIcon } from "../../../assets/SVGIcon/SVGLogo";
import MatchChip from "../../../components/MatchChip";
import "../../InternalUpload/IngestFile/IngestFile.scss";

const FIELDS = [
    ["source", "Info Source"],
    ["entityId", "Entity ID"],
    ["nameMatch", "Name Match"],
    ["faceMatch", "Face Match"],
    ["name", "Name"],
    ["idReference", "ID Reference"],
    ["birthDate", "Date of Birth"],
    ["entityType", "Entity Type"],
    ["gender", "Gender"],
    ["country", "Country"],
    ["category", "Category"],
    ["findings", "Findings"],
];

export default function MatchDetailModal({ row, onClose }) {
    return (
        <Modal
            open={Boolean(row)}
            title="Match Record"
            width={670}
            centered
            footer={null}
            closeIcon={<ModalCloseIcon />}
            onCancel={onClose}
            className="ingest-modal"
        >
            {row && (
                <dl className="case-modal-info">
                    {FIELDS.filter(([key]) => row[key] !== undefined).map(([key, label]) => (
                        <div key={key}>
                            <dt>{label}</dt>
                            <dd>{key.endsWith("Match") ? <MatchChip value={row[key]} /> : row[key]}</dd>
                        </div>
                    ))}
                </dl>
            )}
        </Modal>
    );
}
