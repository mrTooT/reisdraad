import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/root-redirect.ts"),
  route("health", "routes/health.ts"),
  route(":locale", "routes/locale-layout.tsx", [
    index("routes/home.tsx"),
    route("quiz", "routes/quiz.tsx"),
  ]),
] satisfies RouteConfig;
