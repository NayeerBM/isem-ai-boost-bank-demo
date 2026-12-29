import { Tag } from "antd";

export default function StatusTag({ status }) {
    return <Tag className={`status-tag status-tag-${status.toLowerCase().replace(" ", "-")}`}>{status}</Tag>;
}
