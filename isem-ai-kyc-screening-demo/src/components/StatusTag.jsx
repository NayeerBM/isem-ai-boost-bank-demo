import { Tag } from "antd";

export default function StatusTag({ status }) {
    return <Tag className={`batch-status batch-status-${status.toLowerCase().replace(" ", "-")}`}>{status}</Tag>;
}
