import { useState } from "react";
import { Button, Empty, Modal } from "antd";
import { useHref, useNavigate } from "react-router-dom";
import { ModalCloseIcon } from "../../../assets/SVGIcon/SVGLogo";
import SegmentTabs from "../../../components/SegmentTabs";
import { KYC_SCREENING_PATH, UBO_SCREENING_OVERVIEW_PATH } from "../../../routePaths";
import { downloadFile } from "../../../utils/downloadFile";
import { withQuery } from "../../../utils/withQuery";
import DocumentHeader from "../../Ubo/DocumentHeader";
import NameScreeningModal from "../../Ubo/NameScreeningModal";
import { DOCUMENTS, documentText, getPeople, newDocument, UBO_TABS } from "../../Ubo/uboData";
import UboSection from "../../Ubo/UboSections";
import useUboQuery from "./useUboQuery";
import "../KycSearch/KycSearch.scss";
import "../UboMatchSelection/UboMatchSelection.scss";
import "../UboMatchSelection/UboConfirmModal.scss";

const TABLE_WIDTH = 1158;

export default function UboResults() {
    const navigate = useNavigate();
    const { params, setParams, record, slug } = useUboQuery();
    const [expiry] = useState(() => newDocument(slug));
    const [open, setOpen] = useState(null);
    const overviewHref = useHref(UBO_SCREENING_OVERVIEW_PATH);

    if (!record) return <Empty className="ubo-missing" image={Empty.PRESENTED_IMAGE_SIMPLE} />;

    const tabs = UBO_TABS.filter(({ key }) => DOCUMENTS[slug].tabs.includes(key));
    const tab = tabs.find(({ key }) => key === params.get("tab")) ?? tabs[0];

    const screen = (keys) => {
        const query = Object.fromEntries(params);
        delete query.tab;
        if (keys.length < getPeople(record).length) query.records = keys.join(",");
        setOpen(null);
        window.open(withQuery(overviewHref, query), "_blank", "noopener");
    };

    return (
        <>
            <DocumentHeader name={record.name} slug={slug} expiry={expiry}>
                <Button className="kyc-secondary-button" onClick={() => setOpen("search")}>New Search</Button>
                <Button
                    type="primary"
                    className="kyc-primary-button"
                    onClick={() => downloadFile(`${record.name} - ${DOCUMENTS[slug].title}.csv`, documentText(record, [slug]))}
                >
                    Download Full Document
                </Button>
            </DocumentHeader>

            <SegmentTabs
                label="UBO results"
                className="ubo-tabs"
                items={tabs}
                value={tab.key}
                onChange={(key) => setParams({ ...Object.fromEntries(params), tab: key }, { replace: true })}
            />

            <UboSection
                tab={tab.key}
                record={record}
                documents={[slug]}
                width={TABLE_WIDTH}
                onScreen={slug === "company-profile" ? () => setOpen("screening") : undefined}
            />

            <NameScreeningModal open={open === "screening"} record={record} onProceed={screen} onClose={() => setOpen(null)} />

            <Modal
                open={open === "search"}
                title="New Search"
                width={500}
                centered
                footer={null}
                closeIcon={<ModalCloseIcon />}
                onCancel={() => setOpen(null)}
                className="ingest-modal"
                wrapClassName="ubo-confirm-modal"
            >
                <p className="ubo-confirm-modal-text">
                    You are about to perform a new UBO screening. Please ensure you have the full document successfully downloaded before proceeding.
                </p>
                <div className="ubo-confirm-modal-buttons">
                    <Button className="kyc-secondary-button" onClick={() => setOpen(null)}>Back</Button>
                    <Button type="primary" className="kyc-primary-button" onClick={() => navigate(withQuery(KYC_SCREENING_PATH, { tab: "search" }))}>Proceed</Button>
                </div>
            </Modal>
        </>
    );
}
