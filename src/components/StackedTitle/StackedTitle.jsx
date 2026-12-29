import "./StackedTitle.scss";

export default function StackedTitle({ top, bottom }) {
    return (
        <span className="stacked-title">
            <span>{top}</span>
            <small>{bottom}</small>
        </span>
    );
}
