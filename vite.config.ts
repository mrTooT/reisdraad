import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";

export default defineConfig({
  plugins: [svgr(), reactRouter()],
  // Zonder deze regel kent "npm run dev" de afkorting ~/ uit tsconfig.json niet.
  resolve: { tsconfigPaths: true },
});
