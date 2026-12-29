import { Button, Tooltip } from "antd";
import LinkButton from "../LinkButton/LinkButton";

export default function ActionButton({ label, tip, children, to, ...props }) {
    const Component = to ? LinkButton : Button;
    return (
        <Tooltip title={tip}>
            <Component type="text" className="batch-action" aria-label={label} to={to} {...props}>
                {children}
            </Component>
        </Tooltip>
    );
}
