import { Button, Upload } from "antd";
import { DeleteIcon, UploadPicIcon } from "../assets/SVGIcon/SVGLogo";
import "../Watchlist/KycScreening/KycSearch/KycSearch.scss";

export default function FileDrop({ files, formats, hint, className = "", onChange }) {
    const addFile = (file) => {
        if (formats.some((format) => file.name.toLowerCase().endsWith(format))) {
            onChange((list) => [...list, file]);
        }
        return false;
    };

    return (
        <div className={`kyc-upload ${className}`}>
            <Upload.Dragger
                className="kyc-upload-drop"
                accept={formats.join(",")}
                multiple
                showUploadList={false}
                beforeUpload={addFile}
            >
                <div className="kyc-upload-content">
                    <UploadPicIcon className="kyc-upload-pic" />
                    <div className="kyc-upload-text">
                        <strong>Upload File</strong>
                        <span>Drop or Select your files here</span>
                        <small>{hint}</small>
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
                            onClick={() => onChange((list) => list.filter((item) => item.uid !== file.uid))}
                        >
                            <DeleteIcon />
                        </Button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
