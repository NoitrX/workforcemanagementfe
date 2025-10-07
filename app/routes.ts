import { type RouteConfig, layout, route } from "@react-router/dev/routes";


export default [
    layout("layouts/DashboardLayout/DashboardTemplate.tsx", [
        route("/", "./pages/dashboard/dashboard.tsx")
    ]),


    layout("layouts/AuthLayout/AuthTemplate.tsx", [
        route("/signin", "./pages/auth/login.tsx")
    ])
] satisfies RouteConfig;

