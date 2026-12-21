import { Button } from "antd";
import { useHref, useNavigate } from "react-router-dom";

// antd Button that works as a router link: a real href (so it can be opened
// in a new tab) and a client-side navigate on a plain click.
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
