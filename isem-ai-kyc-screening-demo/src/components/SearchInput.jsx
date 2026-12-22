import { useState } from "react";
import { Input } from "antd";
import { SearchIcon } from "../assets/SVGIcon/SVGLogo";

// Searches on Enter (or when cleared), as devtest does.
export default function SearchInput({ className = "", value, ...props }) {
    const [text, setText] = useState(value);
    const [applied, setApplied] = useState(value);
    if (applied !== value) {
        setApplied(value);
        setText(value);
    }

    return (
        <Input.Search
            className={`kyc-history-search ${className}`}
            placeholder="Search"
            prefix={<SearchIcon />}
            allowClear
            value={text}
            onChange={(event) => setText(event.target.value)}
            {...props}
        />
    );
}
