import { Segmented } from "antd";
import "./SegmentTabs.scss";

// Tab strip on antd Segmented, as devtest builds its tabs: the selected
// colour slides to the clicked tab. items: [{ key, label, className }].
// size: "title" (14px/600) or "body" (12px/500).
export default function SegmentTabs({ items, value, onChange, label, size = "title", className = "" }) {
    return (
        <Segmented
            className={`segment-tabs segment-tabs-${size} ${className}`}
            aria-label={label}
            value={value}
            onChange={onChange}
            options={items.map((item) => ({ value: item.key, label: item.label, className: item.className }))}
        />
    );
}
