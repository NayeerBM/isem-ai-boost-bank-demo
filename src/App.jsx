import { useEffect } from "react";

function App() {
    useEffect(() => {
        document.title = "iSEM.ai - KYC Screening";
    }, []);

    return <main />;
}

export default App;
