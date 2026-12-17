import { useEffect, useState } from "react";
import AppLayout from "./AppLayout/AppLayout";
import KycScreening from "./Watchlist/KycScreening/KycScreening";
import "./App.scss";

// Pages built so far. Sidebar entries without a route are display only.
const ROUTES = [
    {
        path: "#/kyc-screening",
        title: "KYC Screening",
        section: "Watchlist Monitoring",
        Page: KycScreening,
    },
];

function findRoute(hash) {
    return ROUTES.find((route) => route.path === hash) ?? ROUTES[0];
}

export default function App() {
    const [route, setRoute] = useState(() => findRoute(window.location.hash));
    const { title, Page } = route;

    useEffect(() => {
        const handleHashChange = () =>
            setRoute(findRoute(window.location.hash));
        window.addEventListener("hashchange", handleHashChange);
        return () => window.removeEventListener("hashchange", handleHashChange);
    }, []);

    useEffect(() => {
        document.title = `iSEM.ai - ${title}`;
    }, [title]);

    return (
        <AppLayout currentRoute={route}>
            <Page />
        </AppLayout>
    );
}
