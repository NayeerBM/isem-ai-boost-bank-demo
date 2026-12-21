import { Button, Popover, Switch, Tooltip } from "antd";
import { FilterIcon } from "../../../assets/SVGIcon/SVGLogo";
import "./FilterPopover.scss";

// Filter button + popover. Figma has no filter frame, so the popover reuses the
// Name Screening settings popover (card, switch rows). A value is shown while
// its switch is on; all are on at first.
// groups: [{ key, label, options: [string] }], hidden: { [groupKey]: [value] }
export default function FilterPopover({ label, groups, hidden, onChange }) {
    const toggle = (groupKey, value, on) => {
        const list = hidden[groupKey] ?? [];
        onChange({
            ...hidden,
            [groupKey]: on ? list.filter((item) => item !== value) : [...list, value],
        });
    };

    const content = (
        <div className="kyc-filter">
            {groups.map((group) => (
                <div key={group.key} className="kyc-filter-group">
                    <span className="text-label">{group.label}</span>
                    <ul className="kyc-settings">
                        {group.options.map((option) => {
                            const id = `filter-${group.key}-${option}`.replace(/\W+/g, "-");
                            return (
                                <li key={option} className="kyc-switch-row">
                                    <Switch
                                        id={id}
                                        className="kyc-switch"
                                        checked={!(hidden[group.key] ?? []).includes(option)}
                                        onChange={(on) => toggle(group.key, option, on)}
                                    />
                                    <label className="text-body" htmlFor={id}>{option}</label>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            ))}
        </div>
    );

    return (
        <Popover
            trigger="click"
            placement="bottomRight"
            align={{ offset: [0, 5] }}
            overlayClassName="kyc-settings-popover kyc-filter-popover"
            content={content}
        >
            {/* devtest names the icon in a tooltip on top. */}
            <Tooltip title="Filter">
                <Button type="text" className="kyc-history-filter" aria-label={label}>
                    <FilterIcon />
                </Button>
            </Tooltip>
        </Popover>
    );
}
