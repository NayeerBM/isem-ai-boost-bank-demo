import { useState } from "react";
import { Button, Input, message, Upload } from "antd";
import { useNavigate } from "react-router-dom";
import { DeleteIcon, UploadPicIcon } from "../../../assets/SVGIcon/SVGLogo";
import LinkButton from "../../../components/LinkButton";
import { ACTION_DELAY } from "../../../hooks/useLoading";
import { QUESTNET_SCREENING_DETAIL_PATH, QUESTNET_SCREENING_PATH } from "../../../routePaths";
import { withQuery } from "../../../utils/withQuery";
import { addScreening } from "../questnetScreeningData";
import "../../KycScreening/KycSearch/KycSearch.scss";
import "../../KycScreening/UboMatchSelection/UboMatchSelection.scss";
import "./NewScreening.scss";

// New Screening (Figma V2.1.0 "New Screening", 83247:267725): "Search Details"
// in the 330px title column, three fields, file upload, Cancel / Search.

// Figma's list of allowed formats.
const FORMATS = [".jpg", ".png", ".gif", ".txt", ".doc", ".docx", ".xlx", ".xlsx", ".pdf", ".msg", ".pst", ".edb", ".ost", ".eml", ".mbox"];

const FIELDS = [
    { key: "rocNo", label: "ROC No." },
    { key: "companyName", label: "Company Name" },
    { key: "policyNo", label: "Policy No." },
];

export default function NewScreening() {
    const navigate = useNavigate();
    const [values, setValues] = useState({ rocNo: "", companyName: "", policyNo: "" });
    const [files, setFiles] = useState([]);
    const [searching, setSearching] = useState(false);

    // Questnet needs a company to look up: ROC No. or Company Name.
    const ready = values.rocNo.trim() !== "" || values.companyName.trim() !== "";

    // Like devtest's Search: spins, then opens the new order's detail.
    const search = () => {
        if (!ready || searching) return;
        setSearching(true);
        setTimeout(() => {
            const row = addScreening(values);
            message.success("Successfully added.");
            navigate(withQuery(QUESTNET_SCREENING_DETAIL_PATH, { orderId: row.orderId }));
        }, ACTION_DELAY);
    };

    return (
        <div className="questnet-new">
            <h3 className="text-title questnet-new-title">Search Details</h3>

            <div className="kyc-fields">
                {FIELDS.map(({ key, label }) => (
                    <div key={key} className="kyc-field">
                        <label className="text-label" htmlFor={`questnet-${key}`}>{label}</label>
                        <Input
                            id={`questnet-${key}`}
                            className="kyc-input"
                            value={values[key]}
                            onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))}
                            onPressEnter={search}
                        />
                    </div>
                ))}

                <div className="kyc-upload questnet-upload">
                    <Upload.Dragger
                        className="kyc-upload-drop"
                        accept={FORMATS.join(",")}
                        multiple
                        showUploadList={false}
                        // Files stay in the browser until the Questnet API exists.
                        beforeUpload={(file) => {
                            setFiles((list) => [...list, file]);
                            return false;
                        }}
                    >
                        <div className="kyc-upload-content">
                            <UploadPicIcon className="kyc-upload-pic" />
                            <div className="kyc-upload-text">
                                <strong>Upload File</strong>
                                <span>Drop or Select your files here</span>
                                <small>{`Formats allowed are ${FORMATS.join(", ")}`}</small>
                            </div>
                        </div>
                    </Upload.Dragger>
                    <ul className="kyc-upload-list">
                        {files.map((file) => (
                            <li key={file.uid}>
                                <span>{file.name}</span>
                                <Button
                                    type="text"
                                    className="kyc-upload-delete"
                                    aria-label={`Remove ${file.name}`}
                                    onClick={() => setFiles((list) => list.filter((item) => item.uid !== file.uid))}
                                >
                                    <DeleteIcon />
                                </Button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="questnet-new-buttons">
                    <LinkButton className="kyc-secondary-button" to={QUESTNET_SCREENING_PATH}>Cancel</LinkButton>
                    <Button
                        type="primary"
                        className="kyc-primary-button"
                        disabled={!ready}
                        loading={searching}
                        onClick={search}
                    >
                        Search
                    </Button>
                </div>
            </div>
        </div>
    );
}
