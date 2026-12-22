import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./AppLayout/AppLayout";
import KycScreening from "./Watchlist/KycScreening/KycScreening";
import BatchScreening from "./Watchlist/BatchScreening/BatchScreening";
import BatchUpload from "./Watchlist/BatchScreening/BatchUpload/BatchUpload";
import UboMatchSelection from "./Watchlist/KycScreening/UboMatchSelection/UboMatchSelection";
import UboResults from "./Watchlist/KycScreening/UboResults/UboResults";
import ScreeningOverview from "./Watchlist/KycScreening/UboResults/ScreeningOverview";
import NameResults from "./Watchlist/KycScreening/UboResults/NameResults";
// import LoginPage from "./LoginPage/LoginPage";
import QuestnetScreening from "./Watchlist/QuestnetScreening/QuestnetScreening";
import NewScreening from "./Watchlist/QuestnetScreening/NewScreening/NewScreening";
import ScreeningDetail from "./Watchlist/QuestnetScreening/ScreeningDetail/ScreeningDetail";
import CaseWorkflow from "./Watchlist/CaseWorkflow/CaseWorkflow";
import CaseDetail from "./Watchlist/CaseWorkflow/CaseDetail/CaseDetail";
import InternalUpload from "./Watchlist/InternalUpload/InternalUpload";
import InternalUploadAdd from "./Watchlist/InternalUpload/InternalUploadAdd/InternalUploadAdd";
import Maintenance from "./Watchlist/Maintenance/Maintenance";
import Exposure from "./Watchlist/Maintenance/Exposure/Exposure";
import Category from "./Watchlist/Maintenance/Category/Category";
import AppUsage from "./AppCenter/AppUsage/AppUsage";
import UboUsage from "./AppCenter/UboUsage/UboUsage";
import PendingPage from "./PendingPage/PendingPage";
import { MENU } from "./AppLayout/menuData";
import {
    QUESTNET_SCREENING_PATH,
    QUESTNET_NEW_SCREENING_PATH,
    QUESTNET_SCREENING_DETAIL_PATH,
    APP_CENTER_PATH,
    APP_USAGE_PATH,
    APP_USAGE_UBO_PATH,
    BATCH_SCREENING_PATH,
    BATCH_UPLOAD_PATH,
    CASE_DETAIL_PATH,
    CASE_WORKFLOW_PATH,
    GUIDEBOOK_PATH,
    INTERNAL_UPLOAD_ADD_PATH,
    INTERNAL_UPLOAD_PATH,
    MAINTENANCE_CATEGORY_PATH,
    MAINTENANCE_EXPOSURE_PATH,
    MAINTENANCE_PATH,
    KYC_SCREENING_PATH,
    KYC_SEARCH_RESULTS_PATH,
    UBO_MATCH_SELECTION_PATH,
    UBO_NAME_RESULTS_PATH,
    UBO_SCREENING_OVERVIEW_PATH,
    UBO_SEARCH_RESULTS_PATH,
    // LOGIN_PATH,
    PEOPLE_PATH,
    SETTINGS_PATH,
    UBO_VIEW_SAMPLE_PATH,
} from "./routePaths";
import "./App.scss";

const WATCHLIST_GROUP = MENU.find((group) => group.crumb === "Watchlist Monitoring");
const WATCHLIST_CRUMB = { label: WATCHLIST_GROUP.crumb, path: WATCHLIST_GROUP.children[0].path };
const KYC_CRUMB = { label: "KYC Screening", path: KYC_SCREENING_PATH };
const MATCH_CRUMB = { label: "Match Selection", path: UBO_MATCH_SELECTION_PATH, keepQuery: true };
const RESULTS_CRUMB = { label: "Results", path: UBO_SEARCH_RESULTS_PATH, keepQuery: true };
const OVERVIEW_CRUMB = { label: "Name Screening Overview", path: UBO_SCREENING_OVERVIEW_PATH, keepQuery: true };
const APP_CENTER_CRUMB = { label: "App Center", path: APP_CENTER_PATH };
const BATCH_CRUMB = { label: "Batch Screening", path: BATCH_SCREENING_PATH };
const CASE_CRUMB = { label: "Case Workflow", path: CASE_WORKFLOW_PATH };
const INTERNAL_CRUMB = { label: "Internal Upload", path: INTERNAL_UPLOAD_PATH };
const MAINTENANCE_CRUMB = { label: "Maintenance", path: MAINTENANCE_PATH };
const QUESTNET_CRUMB = { label: "Questnet Screening", path: QUESTNET_SCREENING_PATH };
const BUILT_PAGES = [CASE_WORKFLOW_PATH, KYC_SCREENING_PATH, INTERNAL_UPLOAD_PATH, BATCH_SCREENING_PATH, QUESTNET_SCREENING_PATH, MAINTENANCE_PATH];

const PENDING_MENU_ROUTES = MENU.flatMap((group) => group.children
    .filter((child) => !BUILT_PAGES.includes(child.path))
    .map((child) => ({
        path: child.path,
        menuPath: child.path,
        crumbs: [{ label: group.crumb, path: group.children[0].path }, child.label],
        Page: PendingPage,
    })));

const ROUTES = [
    {
        path: KYC_SCREENING_PATH,
        menuPath: KYC_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, "KYC Screening"],
        Page: KycScreening,
    },
    {
        path: UBO_MATCH_SELECTION_PATH,
        menuPath: KYC_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, KYC_CRUMB, "Match Selection"],
        Page: UboMatchSelection,
    },
    {
        path: KYC_SEARCH_RESULTS_PATH,
        menuPath: KYC_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, KYC_CRUMB, "Search Results"],
        Page: PendingPage,
    },
    {
        path: UBO_SEARCH_RESULTS_PATH,
        tabsInSearch: true,
        menuPath: KYC_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, KYC_CRUMB, MATCH_CRUMB, "Results"],
        Page: UboResults,
    },
    {
        path: UBO_SCREENING_OVERVIEW_PATH,
        tabsInSearch: true,
        menuPath: KYC_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, KYC_CRUMB, MATCH_CRUMB, RESULTS_CRUMB, "Name Screening Overview"],
        Page: ScreeningOverview,
    },
    {
        path: UBO_NAME_RESULTS_PATH,
        menuPath: KYC_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, KYC_CRUMB, MATCH_CRUMB, RESULTS_CRUMB, OVERVIEW_CRUMB, "Name Results"],
        Page: NameResults,
    },
    {
        path: UBO_VIEW_SAMPLE_PATH,
        menuPath: KYC_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, KYC_CRUMB, "View Sample"],
        Page: PendingPage,
    },
    {
        path: BATCH_SCREENING_PATH,
        tabsInSearch: true,
        menuPath: BATCH_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, "Batch Screening"],
        Page: BatchScreening,
    },
    {
        path: BATCH_UPLOAD_PATH,
        menuPath: BATCH_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, BATCH_CRUMB, "Upload"],
        Page: BatchUpload,
    },
    // {
    //     path: BATCH_FILE_PREVIEW_PATH,
    //     menuPath: BATCH_SCREENING_PATH,
    //     crumbs: [WATCHLIST_CRUMB, BATCH_CRUMB, "File Preview"],
    //     Page: PendingPage,
    // },
    {
        path: QUESTNET_SCREENING_PATH,
        menuPath: QUESTNET_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, "Questnet Screening"],
        Page: QuestnetScreening,
    },
    {
        path: QUESTNET_NEW_SCREENING_PATH,
        menuPath: QUESTNET_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, QUESTNET_CRUMB, "New Screening"],
        Page: NewScreening,
    },
    {
        path: QUESTNET_SCREENING_DETAIL_PATH,
        tabsInSearch: true,
        menuPath: QUESTNET_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, QUESTNET_CRUMB, "Screening Detail"],
        Page: ScreeningDetail,
    },
    {
        path: CASE_WORKFLOW_PATH,
        tabsInSearch: true,
        menuPath: CASE_WORKFLOW_PATH,
        crumbs: [WATCHLIST_CRUMB, "Case Workflow"],
        Page: CaseWorkflow,
    },
    {
        path: CASE_DETAIL_PATH,
        tabsInSearch: true,
        narrowMenu: true,
        menuPath: CASE_WORKFLOW_PATH,
        crumbs: [WATCHLIST_CRUMB, CASE_CRUMB, "Case Detail"],
        Page: CaseDetail,
    },
    {
        path: INTERNAL_UPLOAD_PATH,
        tabsInSearch: true,
        menuPath: INTERNAL_UPLOAD_PATH,
        crumbs: [WATCHLIST_CRUMB, "Internal Upload"],
        Page: InternalUpload,
    },
    {
        path: INTERNAL_UPLOAD_ADD_PATH,
        menuPath: INTERNAL_UPLOAD_PATH,
        crumbs: [WATCHLIST_CRUMB, INTERNAL_CRUMB, "Upload"],
        Page: InternalUploadAdd,
    },
    {
        path: MAINTENANCE_PATH,
        menuPath: MAINTENANCE_PATH,
        crumbs: [WATCHLIST_CRUMB, "Maintenance"],
        Page: Maintenance,
    },
    {
        path: MAINTENANCE_EXPOSURE_PATH,
        menuPath: MAINTENANCE_PATH,
        crumbs: [WATCHLIST_CRUMB, MAINTENANCE_CRUMB, "Exposure"],
        Page: Exposure,
    },
    {
        path: MAINTENANCE_CATEGORY_PATH,
        menuPath: MAINTENANCE_PATH,
        crumbs: [WATCHLIST_CRUMB, MAINTENANCE_CRUMB, "Category"],
        Page: Category,
    },
    { path: APP_USAGE_PATH, menuPath: null, crumbs: [APP_CENTER_CRUMB, "App Usage"], Page: AppUsage },
    {
        path: APP_USAGE_UBO_PATH,
        menuPath: null,
        crumbs: [APP_CENTER_CRUMB, { label: "App Usage", path: APP_USAGE_PATH }, "UBO Screening"],
        Page: UboUsage,
    },
    ...PENDING_MENU_ROUTES,
    ...[
        [PEOPLE_PATH, "People"],
        [SETTINGS_PATH, "Settings"],
        [GUIDEBOOK_PATH, "Guidebook"],
    ].map(([path, title]) => ({ path, menuPath: null, crumbs: [title], Page: PendingPage })),
    // { path: LOGIN_PATH, menuPath: null, crumbs: ["Login"], Page: LoginPage, bare: true },
];

function RoutePage({ route }) {
    const { pathname, search } = useLocation();
    const { crumbs, Page } = route;
    const title = crumbs[crumbs.length - 1];

    useEffect(() => {
        document.title = `iSEM.ai - ${title}`;
    }, [title]);

    // Pages with tabs in the URL stay mounted, so the tab strip can slide.
    const page = <Page key={route.tabsInSearch ? pathname : pathname + search} />;
    return route.bare ? page : <AppLayout currentRoute={route}>{page}</AppLayout>;
}

export default function App() {
    return (
        <Routes>
            {ROUTES.map((route) => (
                <Route key={route.path} path={route.path} element={<RoutePage route={route} />} />
            ))}
            {/* App Usage is the only App Center page designed so far. */}
            <Route path={APP_CENTER_PATH} element={<Navigate to={APP_USAGE_PATH} replace />} />
            <Route path="*" element={<Navigate to={KYC_SCREENING_PATH} replace />} />
        </Routes>
    );
}
