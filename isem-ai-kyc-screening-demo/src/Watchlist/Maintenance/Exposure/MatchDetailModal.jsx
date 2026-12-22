import { Descriptions, Modal } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import MatchChip from "../../../components/MatchChip";
import "../../InternalUpload/IngestFile/IngestFile.scss";

const FIELDS = [
    ["source", "Info Source"],
    ["entityId", "Entity ID"],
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
            closeIcon={<CloseOutlined className="ingest-modal-close" />}
            onCancel={onClose}
            className="ingest-modal"
        >
            {row && (
                <Descriptions column={2} size="small">
                    {FIELDS.map(([key, label]) => <Descriptions.Item key={key} label={label}>{row[key]}</Descriptions.Item>)}
                    <Descriptions.Item label="Name Match"><MatchChip value={row.nameMatch} /></Descriptions.Item>
                    <Descriptions.Item label="Face Match"><MatchChip value={row.faceMatch} /></Descriptions.Item>
                </Descriptions>
            )}
        </Modal>
    );
}
