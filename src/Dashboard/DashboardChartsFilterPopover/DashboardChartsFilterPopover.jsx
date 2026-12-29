import { useState } from "react";
import { Button, Dropdown, Form, Popover, Select, Tooltip } from "antd";
import {
    ChartFilterIcon,
    MinusIcon,
    PillChevronIcon,
    RefreshIcon,
    SelectChevronIcon,
} from "../../assets/icons/SVGLogo";
import { DURATION_OPTIONS, MONTH_OPTIONS, YEAR_SELECT_OPTIONS } from "./dashboardChartPeriods";
import "./DashboardChartsFilterPopover.scss";

const STATISTICS_LABEL = {
    monthly: "Set Monthly Statistics",
    weekly: "Set Weekly Statistics",
};

function FilterSelect({ name, label, options, className = "" }) {
    return (
        <Form.Item name={name} label={label}>
            <Select
                className={`kyc-select ${className}`}
                options={options}
                suffixIcon={<SelectChevronIcon />}
                getPopupContainer={(trigger) => trigger.parentElement}
            />
        </Form.Item>
    );
}

function FilterForm({ value, resetValue, onApply, onClose }) {
    const [form] = Form.useForm();
    const duration = Form.useWatch("duration", form) ?? value.duration;
    const statisticsLabel = STATISTICS_LABEL[duration];

    const apply = () => {
        onApply(form.getFieldsValue(true));
        onClose();
    };

    return (
        <div className="chart-filter">
            <div className="chart-filter-header">
                <span className="text-title">Filters</span>
                <div className="chart-filter-actions">
                    <Tooltip title="Reset">
                        <Button
                            type="text"
                            className="chart-filter-icon-button"
                            aria-label="Reset filters"
                            onClick={() => form.setFieldsValue(resetValue)}
                        >
                            <RefreshIcon />
                        </Button>
                    </Tooltip>
                    <Tooltip title="Close">
                        <Button type="text" className="chart-filter-icon-button" aria-label="Close filters" onClick={onClose}>
                            <MinusIcon />
                        </Button>
                    </Tooltip>
                </div>
            </div>

            <Form
                form={form}
                className="chart-filter-body"
                layout="vertical"
                initialValues={value}
                requiredMark={false}
                onFinish={apply}
            >
                <FilterSelect name="duration" label="Duration" options={DURATION_OPTIONS} className="chart-filter-duration" />

                {statisticsLabel && (
                    <div>
                        <div className="text-label">{statisticsLabel}</div>
                        <div className="chart-filter-group">
                            <FilterSelect name="year" label="Year" options={YEAR_SELECT_OPTIONS} />
                            {duration === "weekly" && <FilterSelect name="month" label="Month" options={MONTH_OPTIONS} />}
                        </div>
                    </div>
                )}

                <Button type="primary" htmlType="submit" className="chart-filter-apply">Apply</Button>
            </Form>
        </div>
    );
}

export default function DashboardChartsFilterPopover({ value, resetValue, onApply, ariaLabel }) {
    const [open, setOpen] = useState(false);

    return (
        <Popover
            trigger="click"
            placement="bottomRight"
            open={open}
            onOpenChange={setOpen}
            content={<FilterForm value={value} resetValue={resetValue} onApply={onApply} onClose={() => setOpen(false)} />}
            overlayClassName="chart-filter-overlay"
            destroyTooltipOnHide
        >
            <Button type="text" className="icon-button" aria-label={ariaLabel}>
                <ChartFilterIcon />
            </Button>
        </Popover>
    );
}

const CLEAR_KEY = "all";

export function FilterPill({
    icon,
    placeholder,
    value,
    options,
    onChange,
    clearLabel,
}) {
    const selected = options.find((option) => option.value === value);

    const items = [
        ...(clearLabel ? [{ key: CLEAR_KEY, label: clearLabel }] : []),
        ...options.map((option) => ({
            key: String(option.value),
            label: option.label,
        })),
    ];

    const handleClick = ({ key }) => {
        const option = options.find((item) => String(item.value) === key);
        onChange(option ? option.value : null);
    };

    return (
        <Dropdown
            menu={{
                items,
                selectable: true,
                selectedKeys: [value === null ? CLEAR_KEY : String(value)],
                onClick: handleClick,
            }}
            trigger={["click"]}
            placement="bottomRight"
            overlayClassName="filter-pill-menu"
        >
            <Button
                type="text"
                className={`filter-pill${selected ? " filter-pill-active" : ""}`}
            >
                {icon}
                <span className="filter-pill-text">
                    {selected ? selected.label : placeholder}
                </span>
                <PillChevronIcon />
            </Button>
        </Dropdown>
    );
}
