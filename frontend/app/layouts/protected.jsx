import { Navigate, Outlet } from "react-router";

import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { useAuth } from "../hooks/useAuth.js";
import "../styles/layouts/protected.css";

export default function ProtectedLayout() {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    else {
        return (
            <div className="protected-layout">
                <Header />

                <main className="protected-layout__content">
                    <Outlet />
                </main>

                <Footer />
            </div>
        );
    }
}
