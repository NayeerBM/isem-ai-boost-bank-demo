import { useEffect, useRef } from "react";
import { Button, Tooltip } from "antd";
import {
    BoldOutlined,
    ClearOutlined,
    ItalicOutlined,
    LinkOutlined,
    OrderedListOutlined,
    UnderlineOutlined,
    UnorderedListOutlined,
} from "@ant-design/icons";
import "./RichText.scss";

const TOOLS = [
    [
        { command: "bold", tip: "Bold", Icon: BoldOutlined },
        { command: "italic", tip: "Italic", Icon: ItalicOutlined },
        { command: "underline", tip: "Underline", Icon: UnderlineOutlined },
        { command: "createLink", tip: "Link", Icon: LinkOutlined },
    ],
    [
        { command: "insertOrderedList", tip: "Numbered List", Icon: OrderedListOutlined },
        { command: "insertUnorderedList", tip: "Bulleted List", Icon: UnorderedListOutlined },
    ],
    [{ command: "removeFormat", tip: "Clear Format", Icon: ClearOutlined }],
];

export default function RichText({ label, defaultValue = "", onChange }) {
    const area = useRef(null);

    useEffect(() => {
        area.current.innerText = defaultValue;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const run = (command) => {
        area.current.focus();
        const selected = window.getSelection().toString();
        if (command === "createLink") {
            if (!selected) return;
            document.execCommand(command, false, /^https?:\/\//.test(selected) ? selected : `https://${selected}`);
        } else {
            document.execCommand(command);
        }
        onChange(area.current.innerText);
    };

    return (
        <div className="rich-text">
            <div className="rich-text-tools">
                {TOOLS.map((group) => (
                    <div key={group[0].command} className="rich-text-group">
                        {group.map(({ command, tip, Icon }) => (
                            <Tooltip key={command} title={tip}>
                                <Button
                                    type="text"
                                    aria-label={tip}
                                    onMouseDown={(event) => event.preventDefault()}
                                    onClick={() => run(command)}
                                >
                                    <Icon />
                                </Button>
                            </Tooltip>
                        ))}
                    </div>
                ))}
            </div>
            <div
                ref={area}
                className="rich-text-area"
                contentEditable
                role="textbox"
                aria-multiline="true"
                aria-label={label}
                onInput={() => onChange(area.current.innerText)}
            />
        </div>
    );
}
