// Hash paths of the pages, shared by App and the pages that link to each other.
// They follow devtest, where KYC Screening lives at "#/watchlist/kyc-screening".
export const KYC_SCREENING_PATH = "#/watchlist/kyc-screening";
export const UBO_MATCH_SELECTION_PATH = `${KYC_SCREENING_PATH}/ubo-match-selection`;
// Opened by Proceed in the Confirmation modal (Figma "Results" frames, not built yet).
export const UBO_SEARCH_RESULTS_PATH = `${KYC_SCREENING_PATH}/ubo-search-results`;
// Opened by "View Sample" on a document type card (no Figma frame yet).
export const UBO_VIEW_SAMPLE_PATH = `${KYC_SCREENING_PATH}/ubo-view-sample`;
// Search on Name Screening opens devtest's KYC search results URL (not built yet).
export const KYC_SEARCH_RESULTS_PATH = `${KYC_SCREENING_PATH}/kyc-search-results`;
