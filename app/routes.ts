import {
  type RouteConfig,
  route,
  index,
  prefix,
} from "@react-router/dev/routes";

export default [
  index("./pages/index/index.tsx"),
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
