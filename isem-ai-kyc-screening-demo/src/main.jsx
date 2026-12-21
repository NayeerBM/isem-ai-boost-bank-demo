import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "antd/dist/antd.css";
import "./index.scss";
import App from "./App";

// HashRouter keeps devtest's "#/..." URLs and needs no server rewrite rules.
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <HashRouter>
            <App />
        </HashRouter>
    </StrictMode>,
);
