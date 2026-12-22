import { StrongHitsIcon, TotalHitsIcon, WeakHitsIcon } from "../../assets/SVGIcon/SVGLogo";

const RECORD_STATS = [
    ["Total Records", ({ rows }) => rows.length, <TotalHitsIcon />],
    ["Total Match", ({ match }) => match.length, <TotalHitsIcon color="#E53935" />],
    ["Total No Match", ({ noMatch }) => noMatch.length, <TotalHitsIcon color="#1A7D71" />],
];
const sum = (key) => ({ match }) => match.reduce((total, row) => total + row[key], 0);
const HIT_STATS = [
    ["Total Hits", sum("total"), <TotalHitsIcon />],
    ["Total Strong Hits", sum("strong"), <StrongHitsIcon />],
    ["Total Weak Hits", sum("weak"), <WeakHitsIcon />],
];

// result: what screenPeople returns. `hits` counts the hits instead of the records.
export default function StatCards({ result, hits, joined }) {
    return (
        <dl className={`ubo-stats${joined ? " ubo-stats-joined" : ""}`}>
            {(hits ? HIT_STATS : RECORD_STATS).map(([label, count, icon]) => (
                <div key={label} className="ubo-stat">
                    {icon}
                    <div>
                        <dd>{count(result).toLocaleString("en-US")}</dd>
                        <dt>{label}</dt>
                    </div>
                </div>
            ))}
        </dl>
    );
}
