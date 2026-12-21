import logo from "../assets/images/logo.png";
import LinkButton from "../components/LinkButton";
import { KYC_SCREENING_PATH } from "../routePaths";
import "./LoginPage.scss";

// After Log Out (devtest "/login"). The login screen is not built yet; the
// button signs back in to KYC Screening so the demo can go on.
export default function LoginPage() {
    return (
        <main className="login-page">
            <img src={logo} alt="iSEM.ai" width={114.66} height={18} />
            <LinkButton type="primary" className="kyc-primary-button" to={KYC_SCREENING_PATH}>
                Log In
            </LinkButton>
        </main>
    );
}
