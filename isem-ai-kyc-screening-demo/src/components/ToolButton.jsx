import { Button, Tooltip } from "antd";

export default function ToolButton({ label, tip, active, children, ...props }) {
    return (
        <Tooltip title={tip}>
            <Button
                className={`kyc-history-filter batch-tool${active ? " batch-tool-active" : ""}`}
                aria-label={label}
                {...props}
            >
                {children}
            </Button>
        </Tooltip>
    );
}
