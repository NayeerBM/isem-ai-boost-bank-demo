import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./AppLayout/AppLayout";
import KycScreening from "./Watchlist/KycScreening/KycScreening";
import BatchScreening from "./Watchlist/BatchScreening/BatchScreening";
import BatchUpload from "./Watchlist/BatchScreening/BatchUpload/BatchUpload";
import UboMatchSelection from "./Watchlist/KycScreening/UboMatchSelection/UboMatchSelection";
import LoginPage from "./LoginPage/LoginPage";
import QuestnetScreening from "./Watchlist/QuestnetScreening/QuestnetScreening";
import NewScreening from "./Watchlist/QuestnetScreening/NewScreening/NewScreening";
import ScreeningDetail from "./Watchlist/QuestnetScreening/ScreeningDetail/ScreeningDetail";
import PendingPage from "./PendingPage/PendingPage";
import { MENU } from "./AppLayout/menuData";
import {
    QUESTNET_SCREENING_PATH,
    QUESTNET_NEW_SCREENING_PATH,
    QUESTNET_SCREENING_DETAIL_PATH,
    APP_CENTER_PATH,
    BATCH_SCREENING_PATH,
    BATCH_UPLOAD_PATH,
    GUIDEBOOK_PATH,
    KYC_SCREENING_PATH,
    KYC_SEARCH_RESULTS_PATH,
    UBO_MATCH_SELECTION_PATH,
    UBO_SEARCH_RESULTS_PATH,
    LOGIN_PATH,
    PEOPLE_PATH,
    SETTINGS_PATH,
    UBO_VIEW_SAMPLE_PATH,
} from "./routePaths";
import "./App.scss";

// Breadcrumb links back (devtest): every crumb but the last is {label, path}.
// The module crumb opens the first page of its sidebar group.
const WATCHLIST_GROUP = MENU.find((group) => group.crumb === "Watchlist Monitoring");
const WATCHLIST_CRUMB = { label: WATCHLIST_GROUP.crumb, path: WATCHLIST_GROUP.children[0].path };
const KYC_CRUMB = { label: "KYC Screening", path: KYC_SCREENING_PATH };
const BATCH_CRUMB = { label: "Batch Screening", path: BATCH_SCREENING_PATH };
const QUESTNET_CRUMB = { label: "Questnet Screening", path: QUESTNET_SCREENING_PATH };
// Pages built in this project; the other sidebar pages are empty for now.
const BUILT_PAGES = [KYC_SCREENING_PATH, BATCH_SCREENING_PATH, QUESTNET_SCREENING_PATH];

// Sidebar pages that are not built yet: their devtest URL opens an empty page.
const PENDING_MENU_ROUTES = MENU.flatMap((group) => group.children
    .filter((child) => !BUILT_PAGES.includes(child.path))
    .map((child) => ({
        path: child.path,
        menuPath: child.path,
        crumbs: [{ label: group.crumb, path: group.children[0].path }, child.label],
        Page: PendingPage,
    })));

// menuPath: the sidebar item that stays active, also on a sub page.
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
        menuPath: KYC_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, KYC_CRUMB, "Search Results"],
        Page: PendingPage,
    },
    {
        path: UBO_VIEW_SAMPLE_PATH,
        menuPath: KYC_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, KYC_CRUMB, "View Sample"],
        Page: PendingPage,
    },
    {
        path: BATCH_SCREENING_PATH,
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
    // File preview is an overlay on the list now (see BatchScreening).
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
        menuPath: QUESTNET_SCREENING_PATH,
        crumbs: [WATCHLIST_CRUMB, QUESTNET_CRUMB, "Screening Detail"],
        Page: ScreeningDetail,
    },
    ...PENDING_MENU_ROUTES,
    // Header "more menu" pages, not built yet.
    ...[
        [PEOPLE_PATH, "People"],
        [APP_CENTER_PATH, "App Center"],
        [SETTINGS_PATH, "Settings"],
        [GUIDEBOOK_PATH, "Guidebook"],
    ].map(([path, title]) => ({ path, menuPath: null, crumbs: [title], Page: PendingPage })),
    // Log Out: devtest's login URL, shown without the header and sidebar.
    { path: LOGIN_PATH, menuPath: null, crumbs: ["Login"], Page: LoginPage, bare: true },
];

// One route's page inside the app shell (or alone for Login).
function RoutePage({ route }) {
    const { pathname, search } = useLocation();
    const { crumbs, Page } = route;
    const title = crumbs[crumbs.length - 1];

    useEffect(() => {
        document.title = `iSEM.ai - ${title}`;
    }, [title]);

    // Keyed by the URL, so new query values (e.g. another name) reload the page.
    const page = <Page key={pathname + search} />;
    return route.bare ? page : <AppLayout currentRoute={route}>{page}</AppLayout>;
}

export default function App() {
    return (
        <Routes>
            {ROUTES.map((route) => (
                <Route key={route.path} path={route.path} element={<RoutePage route={route} />} />
            ))}
            {/* Unknown URLs (and "#/") open KYC Screening, as before. */}
            <Route path="*" element={<Navigate to={KYC_SCREENING_PATH} replace />} />
        </Routes>
    );
}
