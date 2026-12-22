import { useMemo, useState } from "react";
import { Button, Input, message } from "antd";
import { ArrowLeftOutlined, DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { SearchIcon } from "../../../assets/SVGIcon/SVGLogo";
import ActionButton from "../../../components/ActionButton";
import LinkButton from "../../../components/LinkButton";
import useLoading from "../../../hooks/useLoading";
import { MAINTENANCE_PATH } from "../../../routePaths";
import BatchConfirmModal from "../../BatchScreening/BatchConfirmModal";
import PagedTable from "../PagedTable";
import { getCategories, removeCategory } from "../maintenanceData";
import CategoryForm from "./CategoryForm";

const DATE = /^(\d{2})-(\d{2})-(\d{4})$/;
const sortable = (value) => String(value).replace(DATE, "$3$2$1");
const by = (key) => (a, b) => sortable(a[key]).localeCompare(sortable(b[key]), undefined, { numeric: true });

const COLUMNS = [
    { key: "number", dataIndex: "number", title: "Filtering No.", width: 268, sorter: by("number") },
    { key: "description", dataIndex: "description", title: "Description", width: 267, sorter: by("description"), ellipsis: true },
    { key: "createdDate", dataIndex: "createdDate", title: "Created Date", width: 266, sorter: by("createdDate") },
    { key: "updatedDate", dataIndex: "updatedDate", title: "Updated Date", width: 267, sorter: by("updatedDate") },
];

export default function Category() {
    const [query, setQuery] = useState("");
    const [form, setForm] = useState(null);
    const [removing, setRemoving] = useState(null);
    const [version, setVersion] = useState(0);
    const loading = useLoading(`category-${version}`);
    const source = getCategories();

    const rows = useMemo(() => {
        const search = query.trim().toLowerCase();
        return source.filter((row) => COLUMNS.some(({ key }) => String(row[key]).toLowerCase().includes(search)));
    }, [source, query]);

    if (form) {
        return (
            <CategoryForm
                row={form.row}
                onClose={() => {
                    setForm(null);
                    setVersion((value) => value + 1);
                }}
            />
        );
    }

    const columns = [
        ...COLUMNS,
        {
            key: "action",
            title: "Action",
            width: 90,
            align: "center",
            fixed: "right",
            className: "kyc-history-action batch-action-cell",
            render: (_, row) => (
                <>
                    <ActionButton label={`Edit ${row.description}`} tip="Edit" onClick={() => setForm({ row })}><EditOutlined /></ActionButton>
                    <ActionButton label={`Delete ${row.description}`} tip="Delete" onClick={() => setRemoving(row)}><DeleteOutlined /></ActionButton>
                </>
            ),
        },
    ];

    return (
        <div className="category maintenance-list">
            <LinkButton type="text" className="category-back" to={MAINTENANCE_PATH}>
                <ArrowLeftOutlined />
                <span>Back</span>
            </LinkButton>
            <div className="kyc-history-actions batch-toolbar category-toolbar">
                <Input
                    className="kyc-history-search"
                    placeholder="Search"
                    aria-label="Search categories"
                    prefix={<SearchIcon />}
                    allowClear
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />
                <Button type="text" className="category-add" onClick={() => setForm({})}>Add New</Button>
            </div>
            <PagedTable className="maintenance-table-middle" loading={loading} columns={columns} rows={rows} />
            <BatchConfirmModal
                action={removing ? "delete" : undefined}
                fileName={removing?.description}
                onNo={() => setRemoving(null)}
                onYes={() => {
                    removeCategory(removing.key);
                    setRemoving(null);
                    setVersion((value) => value + 1);
                    message.success("Deleted successfully.");
                }}
            />
        </div>
    );
}
