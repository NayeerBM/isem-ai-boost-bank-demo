import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { DOCUMENTS, getUboRecord, newDocument } from "../../Ubo/uboData";
import { findMatches } from "../kycScreeningData";

// The company, document and screened people live in the URL, so a page opened in a new tab shows the same result.
export default function useUboQuery() {
    const [params, setParams] = useSearchParams();
    const company = params.get("company") ?? "";
    const registrationNo = params.get("registrationNo") ?? "";
    const matchKey = params.get("match");
    const records = params.get("records");
    const slug = DOCUMENTS[params.get("document")] ? params.get("document") : "company-profile";

    const result = useMemo(() => {
        const matches = findMatches(company, registrationNo);
        const match = matches.find((row) => row.key === matchKey) ?? matches[0];
        if (!match) return { record: null };
        const people = records ? records.split(",") : undefined;
        const record = getUboRecord(match.name, match.registrationNo);
        return {
            record,
            people,
            ubo: { company, registrationNo, match: match.key, documents: [newDocument(slug)], screened: people ?? "all" },
        };
    }, [company, registrationNo, matchKey, records, slug]);

    return { params, setParams, slug, ...result };
}
