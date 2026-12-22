import { useEffect, useRef } from "react";
import { Segmented } from "antd";
import "./SegmentTabs.scss";

export default function SegmentTabs({ items, value, onChange, label, size = "title", className = "" }) {
    const bar = useRef(null);
    const index = items.findIndex((item) => item.key === value);

    useEffect(() => {
        const strip = bar.current;
        const tab = strip?.querySelectorAll(".ant-segmented-item")[index];
        if (!tab) return;
        const right = tab.offsetLeft + tab.offsetWidth + 2 - strip.clientWidth;
        if (strip.scrollLeft < right) strip.scrollLeft = right;
        else if (strip.scrollLeft > tab.offsetLeft - 2) strip.scrollLeft = tab.offsetLeft - 2;
    }, [index]);

    return (
        <Segmented
            ref={bar}
            className={`segment-tabs segment-tabs-${size} ${className}`}
            aria-label={label}
            value={value}
            onChange={onChange}
            options={items.map((item) => ({ value: item.key, label: item.label, className: item.className }))}
        />
    );
}
