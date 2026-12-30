import "../../Ubo/Ubo.scss";
import { useState } from "react";
import { Button } from "antd";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import DataTable from "../../../components/DataTable/DataTable";
import SearchInput from "../../../components/SearchInput/SearchInput";
import LinkButton from "../../../components/LinkButton/LinkButton";
import FilterModal from "../../../components/FilterModal/FilterModal";
import DocumentTypeCard from "../../Ubo/DocumentTypeCard";
import UboConfirmModal from "./UboConfirmModal";
import useLoading from "../../../hooks/useLoading";
import { EditIcon } from "../../../assets/icons/SVGLogo";
import { KYC_SCREENING_PATH, UBO_SEARCH_RESULTS_PATH } from "../../../routePaths";
import { filterRows } from "../../../utils/filterRows";
import { searchRows } from "../../../utils/searchRows";
import { column, toFilterColumns } from "../../../utils/tableColumns";
import { withQuery } from "../../../utils/withQuery";
import { DOCUMENT_TYPES, findMatches } from "../kycScreeningData";
import "./UboMatchSelection.scss";

const BACK_PATH = withQuery(KYC_SCREENING_PATH, { tab: "history", type: "ubo" });
const NEW_SEARCH_PATH = withQuery(KYC_SCREENING_PATH, { tab: "search" });

const COLUMNS = [
    column("source", "Info Source", 369, { render: (source) => <span className="ubo-match-source">{source}</span> }),
    column("name", "Company Name", 370),
    column("registrationNo", "Registration No.", 369),
];
const FILTER_COLUMNS = toFilterColumns(COLUMNS);
const SEARCH_KEYS = COLUMNS.map(({ key }) => key);

export default function UboMatchSelection() {
    const loading = useLoading("matches");
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const company = params.get("company") ?? "";
    const registrationNo = params.get("registrationNo") ?? "";
    const matches = findMatches(company, registrationNo);
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState([]);
    const [selectedMatch, setSelectedMatch] = useState(matches[0]?.key);
    const [documentType, setDocumentType] = useState(DOCUMENT_TYPES[0].key);
    const [confirmOpen, setConfirmOpen] = useState(false);

    const rows = searchRows(filterRows(matches, filters, FILTER_COLUMNS), query, SEARCH_KEYS);

    return (
        <div className="ubo-match">
            <div className={`ubo-match-banner ubo-match-banner-${matches.length > 0 ? "found" : "none"}`} role="status">
                {matches.length > 0 ? "MATCH FOUND" : "NO MATCH FOUND"}
            </div>

            <div className="ubo-match-toolbar">
                <div className="ubo-match-search">
                    <span className="ubo-match-search-label">Search</span>
                    <span className="ubo-match-chip">{`Company Name: ${company}`}</span>
                    <span className="ubo-match-chip">{`Registration No.: ${registrationNo}`}</span>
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
                className={`app-table ubo-match-table${matches.length > 0 ? "" : " ubo-match-table-empty"}`}
                loading={loading}
                columns={COLUMNS}
                dataSource={rows}
                pagination={false}
                rowSelection={{
                    type: "radio",
                    columnWidth: 50,
                    selectedRowKeys: selectedMatch ? [selectedMatch] : [],
                    onChange: ([key]) => setSelectedMatch(key),
                }}
                onRow={(row) => ({ onClick: () => setSelectedMatch(row.key) })}
            />

            {matches.length > 0 && (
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
                {matches.length > 0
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
                        company,
                        registrationNo,
                        match: selectedMatch,
                        document: DOCUMENT_TYPES.find((type) => type.key === documentType).slug,
                    }));
                }}
            />
        </div>
    );
}
