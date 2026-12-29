import { useState } from "react";
import { Button, message } from "antd";
import SearchInput from "../../../components/SearchInput/SearchInput";
import ActionButton from "../../../components/ActionButton/ActionButton";
import LinkButton from "../../../components/LinkButton/LinkButton";
import PagedTable from "../../../components/PagedTable/PagedTable";
import BatchConfirmModal from "../../BatchScreening/BatchConfirmModal";
import CategoryForm from "./CategoryForm";
import useLoading from "../../../hooks/useLoading";
import { BackArrowIcon, RowDeleteIcon, RowEditIcon } from "../../../assets/icons/SVGLogo";
import { MAINTENANCE_PATH } from "../../../routePaths";
import { searchRows } from "../../../utils/searchRows";
import { actionColumn, column } from "../../../utils/tableColumns";
import { getCategories, removeCategory } from "../maintenanceData";

const COLUMNS = [
    column("number", "Filtering No.", 268),
    column("description", "Description", 267),
    column("createdDate", "Created Date", 266),
    column("updatedDate", "Updated Date", 267),
];
const SEARCH_KEYS = COLUMNS.map(({ key }) => key);

export default function Category() {
    const [query, setQuery] = useState("");
    const [form, setForm] = useState(null);
    const [removing, setRemoving] = useState(null);
    const [version, setVersion] = useState(0);
    const loading = useLoading(`category-${version}`);
    const rows = searchRows(getCategories(), query, SEARCH_KEYS);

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
        actionColumn((_, row) => (
            <>
                <ActionButton label={`Edit ${row.description}`} tip="Edit" onClick={() => setForm({ row })}><RowEditIcon /></ActionButton>
                <ActionButton label={`Delete ${row.description}`} tip="Delete" onClick={() => setRemoving(row)}><RowDeleteIcon /></ActionButton>
            </>
        )),
    ];

    return (
        <div className="category maintenance-list">
            <LinkButton className="back-button" to={MAINTENANCE_PATH}>
                <BackArrowIcon />
                <span>Back</span>
            </LinkButton>
            <div className="table-toolbar batch-toolbar category-toolbar">
                <SearchInput
                    aria-label="Search categories"
                    value={query}
                    onSearch={setQuery}
                />
                <Button className="category-add" onClick={() => setForm({})}>Add New</Button>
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
