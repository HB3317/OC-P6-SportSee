import {
    NavLink,
    useNavigate,
} from "react-router";

import Logo from "./Logo.jsx";
import { useAuth } from "../hooks/useAuth.js";

import "../styles/components/header.css";

export default function Header() {
    const { logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="header">
            <Logo />

            <nav
                className="header__navigation"
                aria-label="Navigation principale"
            >
                <NavLink
                    to="/dashboard"
                    className="header__link"
                >
                    Dashboard
                </NavLink>

                <NavLink
                    to="/profile"
                    className="header__link"
                >
                    Mon profil
                </NavLink>

                <span
                    className="header__separator"
                    aria-hidden="true"
                />

                <button
                    className="header__logout"
                    type="button"
                    onClick={handleLogout}
                >
                    Se déconnecter
                </button>
            </nav>
        </header>
    );
}
