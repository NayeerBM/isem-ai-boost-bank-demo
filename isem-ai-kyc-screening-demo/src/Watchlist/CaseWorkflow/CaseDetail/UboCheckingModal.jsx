import { useState } from "react";
import { Button, Modal } from "antd";
import { ModalCloseIcon } from "../../../assets/SVGIcon/SVGLogo";
import DataTable from "../../../components/DataTable/DataTable";
import SearchInput from "../../../components/SearchInput";
import { DOCUMENT_TYPES, findMatches } from "../../KycScreening/kycScreeningData";
import UboConfirmModal from "../../KycScreening/UboMatchSelection/UboConfirmModal";
import DocumentTypeCard from "../../Ubo/DocumentTypeCard";
import "../../InternalUpload/IngestFile/IngestFile.scss";

const COLUMNS = [
    { key: "source", title: "Info Source", width: 306, render: (source) => <span className="ubo-match-source">{source}</span> },
    { key: "name", title: "Company Name", width: 308 },
    { key: "registrationNo", title: "Registration No.", width: 306 },
].map((column) => ({ ...column, dataIndex: column.key, sorter: (a, b) => a[column.key].localeCompare(b[column.key]) }));

function CheckingForm({ record, onProceed }) {
    const matches = findMatches(record.ubo.company, record.ubo.registrationNo);
    const [query, setQuery] = useState("");
    const [match, setMatch] = useState(record.ubo.match ?? matches[0]?.key);
    const [type, setType] = useState(DOCUMENT_TYPES[0].key);
    const [confirming, setConfirming] = useState(false);
    const text = query.trim().toLowerCase();

    return (
        <>
            <p className="ubo-checking-intro">
                {"You are about to proceed a UBO check on "}
                <strong>{record.name}</strong>
                {" Select the company record and document type you wish to view."}
            </p>

            <div className="ubo-people-head ubo-checking-head">
                <h3 className="text-title">Select Record</h3>
                <SearchInput aria-label="Search company records" value={query} onSearch={setQuery} />
            </div>
            <DataTable
                className="kyc-history-table batch-table maintenance-table maintenance-table-tall"
                columns={COLUMNS}
                dataSource={matches.filter((row) => [row.source, row.name, row.registrationNo].some((value) => value.toLowerCase().includes(text)))}
                tableLayout="fixed"
                pagination={false}
                rowSelection={{ type: "radio", columnWidth: 50, selectedRowKeys: match ? [match] : [], onChange: ([key]) => setMatch(key) }}
                onRow={(row) => ({ onClick: () => setMatch(row.key) })}
            />

            <section className="ubo-document" aria-labelledby="ubo-checking-type">
                <div className="ubo-document-intro">
                    <h3 id="ubo-checking-type" className="text-title">Document Type</h3>
                    <p className="ubo-document-description">Select the document type you wish to view for the selected match record</p>
                </div>
                <div className="ubo-document-cards" role="radiogroup" aria-labelledby="ubo-checking-type">
                    {DOCUMENT_TYPES.map((item) => (
                        <DocumentTypeCard key={item.key} wide type={item} selected={item.key === type} onSelect={setType} />
                    ))}
                </div>
            </section>

            <div className="ubo-modal-buttons">
                <Button type="primary" className="kyc-primary-button" disabled={!match} onClick={() => setConfirming(true)}>Proceed</Button>
            </div>

            <UboConfirmModal
                open={confirming}
                onChange={() => setConfirming(false)}
                onProceed={() => {
                    setConfirming(false);
                    onProceed(match, DOCUMENT_TYPES.find((item) => item.key === type).slug);
                }}
            />
        </>
    );
}

export default function UboCheckingModal({ open, record, onProceed, onClose }) {
    return (
        <Modal
            open={open}
            title="UBO Checking"
            width={1010}
            centered
            destroyOnClose
            footer={null}
            closeIcon={<ModalCloseIcon />}
            onCancel={onClose}
            className="ingest-modal ubo-checking-modal"
        >
            <CheckingForm record={record} onProceed={onProceed} />
        </Modal>
    );
}
