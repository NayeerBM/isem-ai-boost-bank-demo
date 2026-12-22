import { Tag } from "antd";
import "./MatchChip.scss";

export default function MatchChip({ value }) {
    return <Tag className={`match-chip match-chip-${value.toLowerCase().replace(" ", "-")}`}>{value}</Tag>;
}
