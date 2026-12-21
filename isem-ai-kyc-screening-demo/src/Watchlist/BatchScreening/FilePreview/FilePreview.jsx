import { useEffect, useMemo, useState } from "react";
import { Button, Modal, Tooltip } from "antd";
import {
    PreviewCloseIcon,
    // PreviewDeleteIcon,
    PreviewDownloadIcon,
    PreviewPrintIcon,
    ZoomInIcon,
    ZoomOutIcon,
} from "../../../assets/SVGIcon/SVGLogo";
import { downloadFile } from "../../../utils/downloadFile";
import { BATCH_TABS } from "../batchScreeningData";
import { fileRecords } from "./fileRecords";
import "./FilePreview.scss";

// Uploaded file viewer. Batch Screening has no preview frame in Figma, so this
// follows Figma V2.1.0 "Case Workflow > File Preview" (83247:262840): dimmed
// page, dark 69px bar (file name, print, download, delete, close), the
// document on a 1100px white page and round zoom buttons at the bottom right.
const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2];
// Figma: #161419 at 50% over the page (antd 4 has no mask class prop).
const MASK_STYLE = { background: "rgb(22 20 25 / 50%)" };

export default function FilePreview({ tab, row, onClose }) {
    const [zoom, setZoom] = useState(ZOOM_STEPS.indexOf(1));
    const records = useMemo(() => (row ? fileRecords(tab, row) : null), [tab, row]);

    // Esc closes it even when focus is still on the row's icon.
    useEffect(() => {
        if (!row) return undefined;
        const onKey = (event) => {
            if (event.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [row, onClose]);

    const download = () => {
        const lines = [records.columns.join(","), ...records.rows.map((item) => item.join(","))];
        downloadFile(row.fileName.replace(/\.xlsx$/i, ".csv"), lines.join("\n"));
    };

    return (
        <Modal
            visible={Boolean(row)}
            footer={null}
            closable={false}
            width="100%"
            onCancel={onClose}
            afterClose={() => setZoom(ZOOM_STEPS.indexOf(1))}
            wrapClassName="file-preview"
            maskStyle={MASK_STYLE}
            destroyOnClose
        >
            {row && (
                <>
                    <header className="file-preview-bar">
                        <h2 className="file-preview-title">{`${row.fileName} · Page 1/1`}</h2>
                        <div className="file-preview-tools">
                            {/* antd tooltips under the dark bar (devtest style). */}
                            <Tooltip title="Print" placement="bottom">
                                <Button type="text" className="file-preview-tool" aria-label="Print" onClick={() => window.print()}>
                                    <PreviewPrintIcon />
                                </Button>
                            </Tooltip>
                            <Tooltip title="Download" placement="bottom">
                                <Button type="text" className="file-preview-tool" aria-label="Download" onClick={download}>
                                    <PreviewDownloadIcon />
                                </Button>
                            </Tooltip>
                            {/* Delete: no Batch Screening behaviour defined yet (Figma shows the icon on Case Workflow).
                            <Button type="text" className="file-preview-tool" aria-label="Delete" title="Delete">
                                <PreviewDeleteIcon />
                            </Button>
                            */}
                        </div>
                        <Button type="text" className="file-preview-close" aria-label="Close preview" onClick={onClose}>
                            <PreviewCloseIcon />
                        </Button>
                    </header>

                    <div className="file-preview-scroll">
                        <article className="file-preview-doc" style={{ zoom: ZOOM_STEPS[zoom] }}>
                            <p className="file-preview-doc-title">{row.fileName}</p>
                            <p className="file-preview-doc-line">
                                {`Batch Screening · ${BATCH_TABS.find((item) => item.key === tab).label}`}
                            </p>
                            <p className="file-preview-doc-line">{`${row.batchId} · ${row.uploadedDate}`}</p>
                            <table className="file-preview-table">
                                <thead>
                                    <tr>
                                        {records.columns.map((column) => <th key={column}>{column}</th>)}
                                    </tr>
                                </thead>
                                <tbody>
                                    {records.rows.map((item) => (
                                        <tr key={item[0]}>
                                            {item.map((value, index) => <td key={records.columns[index]}>{value}</td>)}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <p className="file-preview-doc-note">Texts are only as mock document.</p>
                        </article>
                    </div>

                    <div className="file-preview-zoom">
                        <Button
                            type="text"
                            className="file-preview-zoom-button"
                            aria-label="Zoom in"
                            disabled={zoom === ZOOM_STEPS.length - 1}
                            onClick={() => setZoom((value) => value + 1)}
                        >
                            <ZoomInIcon />
                        </Button>
                        <Button
                            type="text"
                            className="file-preview-zoom-button"
                            aria-label="Zoom out"
                            disabled={zoom === 0}
                            onClick={() => setZoom((value) => value - 1)}
                        >
                            <ZoomOutIcon />
                        </Button>
                    </div>
                </>
            )}
        </Modal>
    );
}
