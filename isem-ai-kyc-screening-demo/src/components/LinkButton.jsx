import { Button } from "antd";
import { useHref, useNavigate } from "react-router-dom";

export default function LinkButton({ to, onClick, ...props }) {
    const href = useHref(to);
    const navigate = useNavigate();

    return (
        <Button
            {...props}
            href={href}
            onClick={(event) => {
                onClick?.(event);
                const plain = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
                if (!event.defaultPrevented && plain) {
                    event.preventDefault();
                    navigate(to);
                }
            }}
        />
    );
}
