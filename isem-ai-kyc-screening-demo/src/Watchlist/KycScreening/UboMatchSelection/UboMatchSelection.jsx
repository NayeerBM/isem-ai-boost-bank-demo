import { useMemo, useState } from "react";
import { Button, Empty, Input, Table } from "antd";
import {
    EditIcon,
    FileTextIcon,
    OfficeIcon,
    OrgChartIcon,
    SearchIcon,
    SortIcon,
} from "../../../assets/SVGIcon/SVGLogo";
import { DOCUMENT_TYPES, findMatches } from "../kycScreeningData";
import { KYC_SCREENING_PATH, UBO_SEARCH_RESULTS_PATH, UBO_VIEW_SAMPLE_PATH } from "../../../routePaths";
import { applyFilter } from "../../../utils/applyFilter";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import LinkButton from "../../../components/LinkButton";
import { withQuery } from "../../../utils/withQuery";
import FilterPopover from "../FilterPopover/FilterPopover";
import UboConfirmModal from "./UboConfirmModal";
import "./UboMatchSelection.scss";

// UBO Match Selection (Figma "UBO Screening > Match Selection"): pick one
// match record and one document type. Opened from History > UBO (eye icon).

const BACK_PATH = withQuery(KYC_SCREENING_PATH, { tab: "history", type: "ubo" });
const NEW_SEARCH_PATH = withQuery(KYC_SCREENING_PATH, { tab: "search" });

const DOCUMENT_ICONS = {
    companyProfile: OfficeIcon,
    businessProfile: FileTextIcon,
    shareholderAnalysis: OrgChartIcon,
};

function SortableTitle({ label }) {
    return (
        <span className="ubo-match-th">
            {label}
            <SortIcon />
        </span>
    );
}

const COLUMNS = [
    {
        key: "source",
        dataIndex: "source",
        title: <SortableTitle label="Info Source" />,
        width: 369,
        sorter: (a, b) => a.source.localeCompare(b.source),
        render: (source) => <span className="ubo-match-source">{source}</span>,
    },
    {
        key: "name",
        dataIndex: "name",
        title: <SortableTitle label="Company Name" />,
        width: 370,
        sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
        key: "registrationNo",
        dataIndex: "registrationNo",
        title: <SortableTitle label="Registration No." />,
        width: 369,
        sorter: (a, b) => a.registrationNo.localeCompare(b.registrationNo),
    },
];

function DocumentTypeCard({ type, selected, onSelect }) {
    const { key, slug, title, description, credit, disabled } = type;
    const Icon = DOCUMENT_ICONS[key];

    return (
        <div
            className={`ubo-document-card${selected ? " ubo-document-card-selected" : ""}${disabled ? " ubo-document-card-disabled" : ""}`}
            role="radio"
            aria-checked={selected}
            aria-disabled={disabled}
            tabIndex={disabled ? -1 : 0}
            onClick={() => !disabled && onSelect(key)}
            onKeyDown={(event) => {
                if (!disabled && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    onSelect(key);
                }
            }}
        >
            <div className="ubo-document-card-info">
                <Icon color={disabled ? "#7F7F7F" : "#264886"} />
                <span className="ubo-document-card-title">{title}</span>
                <p className="ubo-document-card-body">{description}</p>
            </div>

            {!disabled && (
                <>
                    <div className="ubo-document-card-price">
                        <span className="ubo-document-card-price-label">Total Deductible Credit</span>
                        <span className="ubo-document-card-price-value">{credit}</span>
                    </div>
                    {/* The sample page is not built yet; the link already opens its URL. */}
                    <LinkButton
                        type="link"
                        className="ubo-document-card-sample"
                        to={withQuery(UBO_VIEW_SAMPLE_PATH, { document: slug })}
                        onClick={(event) => event.stopPropagation()}
                    >
                        View Sample
                    </LinkButton>
                </>
            )}
        </div>
    );
}

export default function UboMatchSelection() {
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
    const [hidden, setHidden] = useState({});
    const filterGroups = useMemo(() => [{
        key: "source",
        label: "Info Source",
        options: [...new Set(matches.map((row) => row.source))].sort(),
    }], [matches]);
    const [selectedMatch, setSelectedMatch] = useState(matches[0]?.key);
    const [documentType, setDocumentType] = useState(DOCUMENT_TYPES[0].key);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const found = matches.length > 0;

    const rows = useMemo(() => {
        const text = query.trim().toLowerCase();
        return applyFilter(matches, hidden).filter((row) =>
            [row.source, row.name, row.registrationNo]
                .some((value) => value.toLowerCase().includes(text)));
    }, [matches, query, hidden]);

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
                    <Input
                        className="kyc-history-search"
                        placeholder="Search"
                        aria-label="Search match records"
                        prefix={<SearchIcon />}
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                    <FilterPopover
                        label="Filter match records"
                        groups={filterGroups}
                        hidden={hidden}
                        onChange={setHidden}
                    />
                </div>
            </div>

            <Table
                className={`ubo-match-table${found ? "" : " ubo-match-table-empty"}`}
                columns={COLUMNS}
                dataSource={rows}
                tableLayout="fixed"
                pagination={false}
                locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No data" /> }}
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

            {/* Proceed opens Search Results, which is an empty page until it is built. */}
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
