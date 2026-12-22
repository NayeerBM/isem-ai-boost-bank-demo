import { useMemo, useState } from "react";
import { Button } from "antd";
import DataTable from "../../../components/DataTable/DataTable";
import SearchInput from "../../../components/SearchInput";
import { EditIcon } from "../../../assets/SVGIcon/SVGLogo";
import { DOCUMENT_TYPES, findMatches } from "../kycScreeningData";
import { KYC_SCREENING_PATH, UBO_SEARCH_RESULTS_PATH } from "../../../routePaths";
import { filterRows } from "../../../utils/filterRows";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import LinkButton from "../../../components/LinkButton";
import { withQuery } from "../../../utils/withQuery";
import FilterModal from "../../../components/FilterModal/FilterModal";
import DocumentTypeCard from "../../Ubo/DocumentTypeCard";
import UboConfirmModal from "./UboConfirmModal";
import useLoading from "../../../hooks/useLoading";
import "./UboMatchSelection.scss";

const BACK_PATH = withQuery(KYC_SCREENING_PATH, { tab: "history", type: "ubo" });
const NEW_SEARCH_PATH = withQuery(KYC_SCREENING_PATH, { tab: "search" });

const COLUMNS = [
    {
        key: "source",
        dataIndex: "source",
        title: "Info Source",
        width: 369,
        sorter: (a, b) => a.source.localeCompare(b.source),
        render: (source) => <span className="ubo-match-source">{source}</span>,
    },
    {
        key: "name",
        dataIndex: "name",
        title: "Company Name",
        width: 370,
        sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
        key: "registrationNo",
        dataIndex: "registrationNo",
        title: "Registration No.",
        width: 369,
        sorter: (a, b) => a.registrationNo.localeCompare(b.registrationNo),
    },
];

const FILTER_COLUMNS = [
    { key: "source", label: "Info Source" },
    { key: "name", label: "Company Name" },
    { key: "registrationNo", label: "Registration No." },
];

export default function UboMatchSelection() {
    const loading = useLoading("matches");
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const [search] = useState(() => {
        return {
            company: params.get("company") ?? "",
            registrationNo: params.get("registrationNo") ?? "",
        };
    });
    const matches = useMemo(
        () => findMatches(search.company, search.registrationNo),
        [search],
    );
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState([]);
    const [selectedMatch, setSelectedMatch] = useState(matches[0]?.key);
    const [documentType, setDocumentType] = useState(DOCUMENT_TYPES[0].key);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const found = matches.length > 0;

    const rows = useMemo(() => {
        const text = query.trim().toLowerCase();
        return filterRows(matches, filters, FILTER_COLUMNS).filter((row) =>
            [row.source, row.name, row.registrationNo]
                .some((value) => value.toLowerCase().includes(text)));
    }, [matches, query, filters]);

    return (
        <div className="ubo-match">
            <div className={`ubo-match-banner ubo-match-banner-${found ? "found" : "none"}`} role="status">
                {found ? "MATCH FOUND" : "NO MATCH FOUND"}
            </div>

            <div className="ubo-match-toolbar">
                <div className="ubo-match-search">
                    <span className="ubo-match-search-label">Search</span>
                    <span className="ubo-match-chip">{`Company Name: ${search.company}`}</span>
                    <span className="ubo-match-chip">{`Registration No.: ${search.registrationNo}`}</span>
                    <Link className="ubo-match-edit" to={NEW_SEARCH_PATH}>
                        <EditIcon />
                        Edit
                    </Link>
                </div>

                <div className="ubo-match-actions">
                    <SearchInput
                        aria-label="Search match records"
                        value={query}
                        onSearch={setQuery}
                    />
                    <FilterModal
                        label="Filter match records"
                        columns={FILTER_COLUMNS}
                        value={filters}
                        onChange={setFilters}
                    />
                </div>
            </div>

            <DataTable
                className={`ubo-match-table${found ? "" : " ubo-match-table-empty"}`}
                loading={loading}
                columns={COLUMNS}
                dataSource={rows}
                tableLayout="fixed"
                pagination={false}
                rowSelection={{
                    type: "radio",
                    columnWidth: 50,
                    selectedRowKeys: selectedMatch ? [selectedMatch] : [],
                    onChange: ([key]) => setSelectedMatch(key),
                }}
                onRow={(row) => ({ onClick: () => setSelectedMatch(row.key) })}
            />

            {found && (
                <section className="ubo-document" aria-labelledby="ubo-document-title">
                    <div className="ubo-document-intro">
                        <h2 id="ubo-document-title" className="text-title">Document Type</h2>
                        <p className="ubo-document-description">
                            Select the document type you wish to view for the selected match record
                        </p>
                    </div>
                    <div className="ubo-document-cards" role="radiogroup" aria-labelledby="ubo-document-title">
                        {DOCUMENT_TYPES.map((type) => (
                            <DocumentTypeCard
                                key={type.key}
                                type={type}
                                selected={type.key === documentType}
                                onSelect={setDocumentType}
                            />
                        ))}
                    </div>
                </section>
            )}

            <div className="ubo-match-buttons">
                <LinkButton className="kyc-secondary-button" to={BACK_PATH}>Back</LinkButton>
                {found
                    ? (
                            <Button type="primary" className="kyc-primary-button" disabled={!selectedMatch} onClick={() => setConfirmOpen(true)}>
                                Proceed
                            </Button>
                        )
                    : (
                            <LinkButton type="primary" className="kyc-primary-button ubo-match-new-search" to={NEW_SEARCH_PATH}>
                                New Search
                            </LinkButton>
                        )}
            </div>

            <UboConfirmModal
                open={confirmOpen}
                onChange={() => setConfirmOpen(false)}
                onProceed={() => {
                    navigate(withQuery(UBO_SEARCH_RESULTS_PATH, {
                        company: search.company,
                        registrationNo: search.registrationNo,
                        match: selectedMatch,
                        document: DOCUMENT_TYPES.find((type) => type.key === documentType).slug,
                    }));
                }}
            />
        </div>
    );
}
