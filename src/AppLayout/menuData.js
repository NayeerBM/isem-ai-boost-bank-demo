import {
    AlertCircleIcon,
    ArchiveIcon,
    BriefcaseIcon,
    CardIcon,
    ClipboardListIcon,
    EyeIcon,
    FolderIcon,
    HomeIcon,
    TxMonitoringIcon,
} from "../assets/SVGIcon/SVGLogo";
import { KYC_SCREENING_PATH } from "../routePaths";

// Sidebar in Figma order. Sub pages and their URLs are devtest's (main.js
// menu, 2026-12-18); only KYC Screening is built, the others open an empty
// page. crumb: the first breadcrumb on their pages, as devtest names the module.
// Figma draws Dashboard without a chevron, so it has none (it still opens).
export const MENU = [
    {
        label: "Dashboard",
        crumb: "Dashboard",
        Icon: HomeIcon,
        chevron: false,
        children: [
            { label: "Portfolio", path: "#/dashboard/portfolio" },
            { label: "Onboard Monitoring", path: "#/dashboard/onboard-monitoring" },
            { label: "Client Profile", path: "#/dashboard/client-profile-management" },
            { label: "Watchlist Monitoring", path: "#/dashboard/watchlist-monitoring" },
            { label: "Tx Monitoring", path: "#/dashboard/transaction-monitoring" },
            { label: "Tx Screening", path: "#/dashboard/transaction-screening" },
            { label: "Reports", path: "#/dashboard/report" },
        ],
    },
    {
        label: "Portfolio",
        crumb: "Portfolio",
        Icon: BriefcaseIcon,
        children: [
            { label: "Red Flag Queue", path: "#/portfolio/red-flag-queue" },
            { label: "Client Info", path: "#/portfolio/client-info" },
        ],
    },
    {
        label: "Onboard",
        crumb: "Onboard Monitoring",
        Icon: ArchiveIcon,
        children: [
            { label: "Case Workflow", path: "#/onboard/case-workflow" },
            { label: "EDD Workflow", path: "#/onboard/edd-workflow-list" },
            { label: "Onboard Screening", path: "#/onboard/kyc-screening/kyc-screening" },
            { label: "Batch Screening", path: "#/onboard/batch-screening" },
            { label: "Maintenance", path: "#/onboard/maintenance" },
        ],
    },
    {
        label: "Client Profile",
        crumb: "Client Profile Management",
        Icon: FolderIcon,
        children: [
            { label: "ODD Workflow", path: "#/client-profile-management/odd-workflow-list" },
            { label: "Risk Maintenance", path: "#/client-profile-management/risk-maintenance" },
        ],
    },
    {
        label: "Watchlist",
        crumb: "Watchlist Monitoring",
        Icon: AlertCircleIcon,
        // Figma's list; Questnet Screening is not in devtest, its URL follows the others.
        children: [
            { label: "Case Workflow", path: "#/watchlist/case-workflow" },
            { label: "KYC Screening", path: KYC_SCREENING_PATH },
            { label: "Internal Upload", path: "#/watchlist/internal-upload" },
            { label: "Batch Screening", path: "#/watchlist/batch-screening" },
            { label: "Questnet Screening", path: "#/watchlist/questnet-screening" },
            { label: "Maintenance", path: "#/watchlist/maintenance" },
        ],
    },
    {
        label: "Tx Monitoring",
        crumb: "Transaction Monitoring",
        Icon: TxMonitoringIcon,
        children: [
            { label: "Case Workflow", path: "#/transaction-monitoring/case-workflow" },
            { label: "Manual Case", path: "#/transaction-monitoring/case-manual" },
            { label: "Maintenance", path: "#/transaction-monitoring/maintenance" },
            { label: "AI Segmentation", path: "#/transaction-monitoring/ai-segmentation" },
        ],
    },
    {
        label: "Tx Screening",
        crumb: "Transaction Screening",
        Icon: CardIcon,
        children: [
            { label: "Case Workflow", path: "#/transaction-screening/case-workflow" },
            { label: "Maintenance", path: "#/transaction-screening/maintenance" },
        ],
    },
    {
        label: "Fraud",
        crumb: "Fraud Monitoring",
        Icon: EyeIcon,
        // Fraud is only in Figma; devtest has just its settings
        // ("/settings/fraud-monitoring/..."), so this URL follows that name.
        children: [
            { label: "Case Workflow", path: "#/fraud-monitoring/case-workflow" },
        ],
    },
    {
        label: "Reports",
        crumb: "Reports",
        Icon: ClipboardListIcon,
        children: [
            { label: "CTR List", path: "#/report/ctr-workflow-list" },
            { label: "Report Extraction", path: "#/report/report-extraction-list" },
            { label: "STR List", path: "#/report/str-maintenance-list" },
        ],
    },
];

// Group that holds a page, by the page's sidebar path.
export function findGroup(path) {
    return MENU.find((group) => group.children.some((child) => child.path === path));
}
