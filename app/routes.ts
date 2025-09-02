import {
  type RouteConfig,
  route,
  index,
  prefix,
} from "@react-router/dev/routes";

export default [
  index("./pages/index/index.tsx"),
  route("login", "./pages/login/index.tsx"),
  route("signup", "./pages/signup/index.tsx"),
  route("signup-detail", "./pages/signupDetail/index.tsx"),
  route("forgot-password", "./pages/forgotPassword/index.tsx"),
  route("reset-link", "./pages/resetLink/index.tsx"),
  route("reset-password", "./pages/resetPassword/index.tsx"),
  ...prefix("shipments", [
    index("./pages/shipments/index.tsx"),
    route("new", "./pages/shipments/new.tsx"),
    route(":id", "./pages/shipments/edit.tsx"),
  ]),
  ...prefix("rates", [
    index("./pages/rates/index.tsx"),
    // route("new", "./pages/rates/new.tsx"),
    // route(":id", "./pages/rates/edit.tsx"),
  ]),
  // Add more routes here as needed
  // The pattern is:
  // route("some/path", "./some/file.tsx"),
  // pattern ^           ^ module file
] satisfies RouteConfig;
