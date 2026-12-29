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
} from "../assets/icons/SVGLogo";
import {
    BATCH_SCREENING_PATH,
    BOARD_OVERVIEW_PATH,
    CASE_WORKFLOW_PATH,
    COMMITTEE_OVERVIEW_PATH,
    INTERNAL_UPLOAD_PATH,
    KYC_SCREENING_PATH,
    MAINTENANCE_PATH,
    QUESTNET_SCREENING_PATH,
} from "../routePaths";

export const MENU = [
    {
        label: "Dashboard",
        crumb: "Dashboard",
        Icon: HomeIcon,
        chevron: false,
        children: [
            { label: "Board Overview", path: BOARD_OVERVIEW_PATH },
            { label: "Committee Overview", path: COMMITTEE_OVERVIEW_PATH },
            { label: "Portfolio", path: "/dashboard/portfolio" },
            { label: "Onboard Monitoring", path: "/dashboard/onboard-monitoring" },
            { label: "Client Profile", path: "/dashboard/client-profile-management" },
            { label: "Watchlist Monitoring", path: "/dashboard/watchlist-monitoring" },
            { label: "Tx Monitoring", path: "/dashboard/transaction-monitoring" },
            { label: "Tx Screening", path: "/dashboard/transaction-screening" },
            { label: "Reports", path: "/dashboard/report" },
        ],
    },
    {
        label: "Portfolio",
        crumb: "Portfolio",
        Icon: BriefcaseIcon,
        children: [
            { label: "Red Flag Queue", path: "/portfolio/red-flag-queue" },
            { label: "Client Info", path: "/portfolio/client-info" },
        ],
    },
    {
        label: "Onboard",
        crumb: "Onboard Monitoring",
        Icon: ArchiveIcon,
        children: [
            { label: "Case Workflow", path: "/onboard/case-workflow" },
            { label: "EDD Workflow", path: "/onboard/edd-workflow-list" },
            { label: "Onboard Screening", path: "/onboard/kyc-screening/kyc-screening" },
            { label: "Batch Screening", path: "/onboard/batch-screening" },
            { label: "Maintenance", path: "/onboard/maintenance" },
        ],
    },
    {
        label: "Client Profile",
        crumb: "Client Profile Management",
        Icon: FolderIcon,
        children: [
            { label: "ODD Workflow", path: "/client-profile-management/odd-workflow-list" },
            { label: "Risk Maintenance", path: "/client-profile-management/risk-maintenance" },
        ],
    },
    {
        label: "Watchlist",
        crumb: "Watchlist Monitoring",
        Icon: AlertCircleIcon,
        children: [
            { label: "Case Workflow", path: CASE_WORKFLOW_PATH },
            { label: "KYC Screening", path: KYC_SCREENING_PATH },
            { label: "Internal Upload", path: INTERNAL_UPLOAD_PATH },
            { label: "Batch Screening", path: BATCH_SCREENING_PATH },
            { label: "Questnet Screening", path: QUESTNET_SCREENING_PATH },
            { label: "Maintenance", path: MAINTENANCE_PATH },
        ],
    },
    {
        label: "Tx Monitoring",
        crumb: "Transaction Monitoring",
        Icon: TxMonitoringIcon,
        children: [
            { label: "Case Workflow", path: "/transaction-monitoring/case-workflow" },
            { label: "Manual Case", path: "/transaction-monitoring/case-manual" },
            { label: "Maintenance", path: "/transaction-monitoring/maintenance" },
            { label: "AI Segmentation", path: "/transaction-monitoring/ai-segmentation" },
        ],
    },
    {
        label: "Tx Screening",
        crumb: "Transaction Screening",
        Icon: CardIcon,
        children: [
            { label: "Case Workflow", path: "/transaction-screening/case-workflow" },
            { label: "Maintenance", path: "/transaction-screening/maintenance" },
        ],
    },
    {
        label: "Fraud",
        crumb: "Fraud Monitoring",
        Icon: EyeIcon,
        children: [
            { label: "Case Workflow", path: "/fraud-monitoring/case-workflow" },
        ],
    },
    {
        label: "Reports",
        crumb: "Reports",
        Icon: ClipboardListIcon,
        children: [
            { label: "CTR List", path: "/report/ctr-workflow-list" },
            { label: "Report Extraction", path: "/report/report-extraction-list" },
            { label: "STR List", path: "/report/str-maintenance-list" },
        ],
    },
];

export function findGroup(path) {
    return MENU.find((group) => group.children.some((child) => child.path === path));
}
