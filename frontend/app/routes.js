import { layout, route } from "@react-router/dev/routes";

export default [
    route("login?", "pages/login.jsx"),

    layout("layouts/protected.jsx", [
        route("dashboard", "pages/dashboard.jsx"),
        route("profile", "pages/profile.jsx"),
        route("*", "pages/not-found.jsx"),
    ]),
];
