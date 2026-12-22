import { useEffect, useRef } from "react";
import { Segmented } from "antd";
import "./SegmentTabs.scss";

// Tab strip on antd Segmented, as devtest builds its tabs: the selected
// colour slides to the clicked tab. items: [{ key, label, className }].
// size: "title" (14px/600) or "body" (12px/500).
export default function SegmentTabs({ items, value, onChange, label, size = "title", className = "" }) {
    const bar = useRef(null);
    const index = items.findIndex((item) => item.key === value);

    // A strip with more tabs than fit scrolls until the open tab is in view.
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
