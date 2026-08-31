import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/index.jsx"),
  route("login", "routes/login.jsx"),
  route("dashboard", "routes/dashboard.jsx"),
  route("profile", "routes/profile.jsx"),
  route("*", "routes/not-found.jsx"),
];
