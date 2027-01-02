import { index, route, type RouteConfig } from "@react-router/dev/routes";
import { destinationSegment } from "./destinations/paths";
import { savedSegment } from "./saved/paths";

export default [
  index("routes/root-redirect.ts"),
  route("health", "routes/health.ts"),
  route(":locale", "routes/locale-layout.tsx", [
    index("routes/home.tsx"),
    route("quiz", "routes/quiz.tsx"),
    route("save", "routes/save.ts"),
    ...Object.entries(savedSegment).map(([locale, segment]) =>
      route(segment, "routes/saved.tsx", { id: `saved-${locale}` }),
    ),
    ...Object.entries(destinationSegment).flatMap(([locale, segment]) => [
      route(segment, "routes/destinations.tsx", { id: `destinations-${locale}` }),
      route(`${segment}/:slug`, "routes/destination.tsx", { id: `destination-${locale}` }),
    ]),
  ]),
] satisfies RouteConfig;
