import { Button, Tooltip } from "antd";
import { ShareIcon } from "../../assets/icons/SVGLogo";
import "./ExportButton.scss";

// Not shown for now: uncomment the Export lines in the Board and Committee pages to use it.
export default function ExportButton({ onClick }) {
    return (
        <div className="page-toolbar">
            <Tooltip title="Export CSV" placement="left">
                <Button type="text" className="icon-button" onClick={onClick} aria-label="Export dashboard data as CSV">
                    <ShareIcon />
                </Button>
            </Tooltip>
        </div>
    );
}
