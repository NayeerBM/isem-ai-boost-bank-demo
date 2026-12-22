import { useState } from "react";
import { Button, DatePicker, Input, InputNumber, message, Modal, Select, Tooltip } from "antd";
import { CloseOutlined, ReloadOutlined } from "@ant-design/icons";
import moment from "moment";
import { FilterIcon } from "../../assets/SVGIcon/SVGLogo";
import { CONDITION_LABELS, CONDITIONS, DATE_FORMAT } from "../../utils/filterRows";
import "../../Watchlist/KycScreening/KycSearch/KycSearch.scss";
import "../../Watchlist/KycScreening/KycHistory/KycHistory.scss";
import "./FilterModal.scss";

const OPERATORS = [
    { value: "or", label: "Or" },
    { value: "and", label: "And" },
];

let nextId = 0;
const blankRow = () => {
    nextId += 1;
    return { id: nextId, operator: undefined, column: undefined, condition: undefined, value: "" };
};

const isBlank = (row) => !row.operator && !row.column && !row.condition && !row.value;

function ValueInput({ type, value, onChange }) {
    if (type === "Date") {
        return (
            <DatePicker
                placeholder="Please Select"
                format={DATE_FORMAT}
                value={value ? moment(value, DATE_FORMAT) : null}
                onChange={(_, text) => onChange(text)}
            />
        );
    }
    if (type === "Number") {
        return (
            <InputNumber
                placeholder="Please Input"
                value={value === "" ? null : value}
                onChange={(number) => onChange(number === null ? "" : String(number))}
            />
        );
    }
    return <Input placeholder="Please Input" allowClear value={value} onChange={(event) => onChange(event.target.value)} />;
}

export default function FilterModal({ label, columns, value, onChange }) {
    const [open, setOpen] = useState(false);
    const [rows, setRows] = useState([]);

    const typeOf = (key) => columns.find((column) => column.key === key)?.type ?? "String";
    const update = (id, next) => setRows((list) => list.map((row) => (row.id === id ? { ...row, ...next } : row)));

    const show = () => {
        setRows(value.length ? value : [blankRow()]);
        setOpen(true);
    };

    const remove = (id) => setRows((list) => list
        .filter((row) => row.id !== id)
        .map((row, index) => (index === 0 ? { ...row, operator: undefined } : row)));

    const apply = () => {
        if (rows.length === 1 && isBlank(rows[0])) {
            message.success("No filter applied.");
            onChange([]);
            setOpen(false);
            return;
        }
        const complete = rows.every((row, index) => (index === 0 || row.operator)
            && row.column
            && row.condition
            && (typeOf(row.column) === "String" || row.value));
        if (!complete) {
            message.warning("Please fill in all column.");
            return;
        }
        message.success(`${rows.length} filter(s) applied.`);
        onChange(rows);
        setOpen(false);
    };

    return (
        <>
            <Tooltip title="Filter">
                <Button
                    type="text"
                    className={`kyc-history-filter${value.length ? " filter-button-active" : ""}`}
                    aria-label={label}
                    onClick={show}
                >
                    <FilterIcon />
                    {value.length > 0 && <span>{value.length}</span>}
                </Button>
            </Tooltip>
            <Modal
                className="filter-modal"
                open={open}
                width={1011}
                footer={null}
                destroyOnClose
                closeIcon={<CloseOutlined className="filter-modal-round" />}
                onCancel={() => setOpen(false)}
                title={(
                    <div className="filter-modal-title">
                        Filter
                        <Tooltip title="Reset">
                            <Button type="text" className="filter-modal-reset" aria-label="Reset" onClick={() => setRows([blankRow()])}>
                                <ReloadOutlined className="filter-modal-round" />
                            </Button>
                        </Tooltip>
                    </div>
                )}
            >
                {rows.map((row, index) => {
                    const type = typeOf(row.column);
                    return (
                        <div key={row.id} className="filter-modal-row">
                            <div className="filter-modal-field filter-modal-operator">
                                <span className="text-label">Operator</span>
                                <Select
                                    placeholder="Please Select"
                                    disabled={index === 0}
                                    options={OPERATORS}
                                    value={row.operator}
                                    onChange={(operator) => update(row.id, { operator })}
                                />
                            </div>
                            <div className="filter-modal-field">
                                <span className="text-label">Identifier</span>
                                <Select
                                    placeholder="Please Select"
                                    options={columns.map((column) => ({ value: column.key, label: column.label }))}
                                    value={row.column}
                                    onChange={(column) => update(row.id, { column, condition: undefined, value: "" })}
                                />
                            </div>
                            <div className="filter-modal-field">
                                <span className="text-label">Condition</span>
                                <Select
                                    placeholder="Please Select"
                                    options={row.column
                                        ? CONDITIONS[type].map((key) => ({ value: key, label: CONDITION_LABELS[key] }))
                                        : []}
                                    value={row.condition}
                                    onChange={(condition) => update(row.id, { condition })}
                                />
                            </div>
                            <div className="filter-modal-field">
                                <span className="text-label">Value</span>
                                <ValueInput type={type} value={row.value} onChange={(next) => update(row.id, { value: next })} />
                            </div>
                            {rows.length > 1 && (
                                <Button type="text" className="filter-modal-remove" aria-label="Remove filter" onClick={() => remove(row.id)}>
                                    <CloseOutlined />
                                </Button>
                            )}
                        </div>
                    );
                })}
                <Button type="link" className="filter-modal-add" onClick={() => setRows((list) => [...list, blankRow()])}>
                    + Add Filter
                </Button>
                <div className="filter-modal-footer">
                    <Button type="primary" className="kyc-primary-button" onClick={apply}>Apply</Button>
                </div>
            </Modal>
        </>
    );
}
