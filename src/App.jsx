import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./AppLayout/AppLayout";
import BoardOverviewCharts from "./Dashboard/BoardOverviewCharts/BoardOverviewCharts";
import CommitteeOverviewCharts from "./Dashboard/CommitteeOverviewCharts/CommitteeOverviewCharts";
import KycScreening from "./Watchlist/KycScreening/KycScreening";
import BatchScreening from "./Watchlist/BatchScreening/BatchScreening";
import BatchUpload from "./Watchlist/BatchScreening/BatchUpload/BatchUpload";
import UboMatchSelection from "./Watchlist/KycScreening/UboMatchSelection/UboMatchSelection";
import UboResults from "./Watchlist/KycScreening/UboResults/UboResults";
import ScreeningOverview from "./Watchlist/KycScreening/UboResults/ScreeningOverview";
import NameResults from "./Watchlist/KycScreening/UboResults/NameResults";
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
import {
    APP_CENTER_PATH,
    APP_USAGE_PATH,
    APP_USAGE_UBO_PATH,
    BATCH_SCREENING_PATH,
    BATCH_UPLOAD_PATH,
    BOARD_OVERVIEW_PATH,
    CASE_DETAIL_PATH,
    CASE_WORKFLOW_PATH,
    COMMITTEE_OVERVIEW_PATH,
    GUIDEBOOK_PATH,
    INTERNAL_UPLOAD_ADD_PATH,
    INTERNAL_UPLOAD_PATH,
    KYC_SCREENING_PATH,
    KYC_SEARCH_RESULTS_PATH,
    LOG_OUT_PATH,
    MAINTENANCE_CATEGORY_PATH,
    MAINTENANCE_EXPOSURE_PATH,
    MAINTENANCE_PATH,
    PEOPLE_PATH,
    QUESTNET_NEW_SCREENING_PATH,
    QUESTNET_SCREENING_DETAIL_PATH,
    QUESTNET_SCREENING_PATH,
    SETTINGS_PATH,
    UBO_MATCH_SELECTION_PATH,
    UBO_NAME_RESULTS_PATH,
    UBO_SCREENING_OVERVIEW_PATH,
    UBO_SEARCH_RESULTS_PATH,
    UBO_VIEW_SAMPLE_PATH,
} from "./routePaths";
import { MENU } from "./AppLayout/menuData";
import "./App.scss";

const WATCHLIST_GROUP = MENU.find((group) => group.crumb === "Watchlist Monitoring");
const WATCHLIST_CRUMB = { label: WATCHLIST_GROUP.crumb, path: WATCHLIST_GROUP.children[0].path };
const DASHBOARD_CRUMB = { label: "Dashboard", path: BOARD_OVERVIEW_PATH };
const KYC_CRUMB = { label: "KYC Screening", path: KYC_SCREENING_PATH };
const MATCH_CRUMB = { label: "Match Selection", path: UBO_MATCH_SELECTION_PATH, keepQuery: true };
const RESULTS_CRUMB = { label: "Results", path: UBO_SEARCH_RESULTS_PATH, keepQuery: true };
const OVERVIEW_CRUMB = { label: "Name Screening Overview", path: UBO_SCREENING_OVERVIEW_PATH, keepQuery: true };
const APP_CENTER_CRUMB = { label: "App Center", path: APP_CENTER_PATH };
const APP_USAGE_CRUMB = { label: "App Usage", path: APP_USAGE_PATH };
const BATCH_CRUMB = { label: "Batch Screening", path: BATCH_SCREENING_PATH };
const CASE_CRUMB = { label: "Case Workflow", path: CASE_WORKFLOW_PATH };
const INTERNAL_CRUMB = { label: "Internal Upload", path: INTERNAL_UPLOAD_PATH };
const MAINTENANCE_CRUMB = { label: "Maintenance", path: MAINTENANCE_PATH };
const QUESTNET_CRUMB = { label: "Questnet Screening", path: QUESTNET_SCREENING_PATH };

function watchlistRoute(path, Page, crumbs, options) {
    const menuPath = path.split("/").slice(0, 3).join("/");
    return { path, Page, crumbs: [WATCHLIST_CRUMB, ...crumbs], menuPath, ...options };
}

const BUILT_ROUTES = [
    { path: BOARD_OVERVIEW_PATH, Page: BoardOverviewCharts, crumbs: [DASHBOARD_CRUMB, "Board Overview"], menuPath: BOARD_OVERVIEW_PATH },
    { path: COMMITTEE_OVERVIEW_PATH, Page: CommitteeOverviewCharts, crumbs: [DASHBOARD_CRUMB, "Committee Overview"], menuPath: COMMITTEE_OVERVIEW_PATH },
    watchlistRoute(KYC_SCREENING_PATH, KycScreening, ["KYC Screening"]),
    watchlistRoute(UBO_MATCH_SELECTION_PATH, UboMatchSelection, [KYC_CRUMB, "Match Selection"]),
    watchlistRoute(KYC_SEARCH_RESULTS_PATH, PendingPage, [KYC_CRUMB, "Search Results"]),
    watchlistRoute(UBO_SEARCH_RESULTS_PATH, UboResults, [KYC_CRUMB, MATCH_CRUMB, "Results"], { tabsInSearch: true }),
    watchlistRoute(
        UBO_SCREENING_OVERVIEW_PATH,
        ScreeningOverview,
        [KYC_CRUMB, MATCH_CRUMB, RESULTS_CRUMB, "Name Screening Overview"],
        { tabsInSearch: true },
    ),
    watchlistRoute(UBO_NAME_RESULTS_PATH, NameResults, [KYC_CRUMB, MATCH_CRUMB, RESULTS_CRUMB, OVERVIEW_CRUMB, "Name Results"]),
    watchlistRoute(UBO_VIEW_SAMPLE_PATH, PendingPage, [KYC_CRUMB, "View Sample"]),
    watchlistRoute(BATCH_SCREENING_PATH, BatchScreening, ["Batch Screening"], { tabsInSearch: true }),
    watchlistRoute(BATCH_UPLOAD_PATH, BatchUpload, [BATCH_CRUMB, "Upload"]),
    watchlistRoute(QUESTNET_SCREENING_PATH, QuestnetScreening, ["Questnet Screening"]),
    watchlistRoute(QUESTNET_NEW_SCREENING_PATH, NewScreening, [QUESTNET_CRUMB, "New Screening"]),
    watchlistRoute(QUESTNET_SCREENING_DETAIL_PATH, ScreeningDetail, [QUESTNET_CRUMB, "Screening Detail"], { tabsInSearch: true }),
    watchlistRoute(CASE_WORKFLOW_PATH, CaseWorkflow, ["Case Workflow"], { tabsInSearch: true }),
    watchlistRoute(CASE_DETAIL_PATH, CaseDetail, [CASE_CRUMB, "Case Detail"], { tabsInSearch: true, narrowMenu: true }),
    watchlistRoute(INTERNAL_UPLOAD_PATH, InternalUpload, ["Internal Upload"], { tabsInSearch: true }),
    watchlistRoute(INTERNAL_UPLOAD_ADD_PATH, InternalUploadAdd, [INTERNAL_CRUMB, "Upload"]),
    watchlistRoute(MAINTENANCE_PATH, Maintenance, ["Maintenance"]),
    watchlistRoute(MAINTENANCE_EXPOSURE_PATH, Exposure, [MAINTENANCE_CRUMB, "Exposure"]),
    watchlistRoute(MAINTENANCE_CATEGORY_PATH, Category, [MAINTENANCE_CRUMB, "Category"]),
    { path: APP_USAGE_PATH, Page: AppUsage, crumbs: [APP_CENTER_CRUMB, "App Usage"] },
    { path: APP_USAGE_UBO_PATH, Page: UboUsage, crumbs: [APP_CENTER_CRUMB, APP_USAGE_CRUMB, "UBO Screening"] },
    { path: PEOPLE_PATH, Page: PendingPage, crumbs: ["People"] },
    { path: SETTINGS_PATH, Page: PendingPage, crumbs: ["Settings"] },
    { path: GUIDEBOOK_PATH, Page: PendingPage, crumbs: ["Guidebook"] },
];

const PENDING_ROUTES = MENU.flatMap(({ crumb, children }) => children
    .filter(({ path }) => !BUILT_ROUTES.some((route) => route.path === path))
    .map(({ path, label }) => ({
        path,
        Page: PendingPage,
        crumbs: [{ label: crumb, path: children[0].path }, label],
        menuPath: path,
    })));

const ROUTES = [...BUILT_ROUTES, ...PENDING_ROUTES];

function RoutePage({ route }) {
    const { pathname, search } = useLocation();
    const { crumbs, Page } = route;
    const title = crumbs[crumbs.length - 1];

    useEffect(() => {
        document.title = `iSEM.ai - ${title}`;
    }, [title]);

    // Pages with tabs in the URL stay mounted, so the tab strip can slide.
    return (
        <AppLayout currentRoute={route}>
            <Page key={route.tabsInSearch ? pathname : pathname + search} />
        </AppLayout>
    );
}

export default function App() {
    return (
        <Routes>
            {ROUTES.map((route) => (
                <Route key={route.path} path={route.path} element={<RoutePage route={route} />} />
            ))}
            <Route path={APP_CENTER_PATH} element={<Navigate to={APP_USAGE_PATH} replace />} />
            <Route path={LOG_OUT_PATH} element={null} />
            <Route path="*" element={<Navigate to={BOARD_OVERVIEW_PATH} replace />} />
        </Routes>
    );
}
