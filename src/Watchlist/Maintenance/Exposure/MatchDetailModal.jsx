import AppModal from "../../../components/AppModal/AppModal";
import MatchChip from "../../../components/MatchChip/MatchChip";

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
        <AppModal
            open={Boolean(row)}
            title="Match Record"
            width={670}
            onCancel={onClose}
        >
            {row && (
                <dl className="modal-info">
                    {FIELDS.filter(([key]) => row[key] !== undefined).map(([key, label]) => (
                        <div key={key}>
                            <dt>{label}</dt>
                            <dd>{key.endsWith("Match") ? <MatchChip value={row[key]} /> : row[key]}</dd>
                        </div>
                    ))}
                </dl>
            )}
        </AppModal>
    );
}
