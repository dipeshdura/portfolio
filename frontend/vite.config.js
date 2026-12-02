import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv, normalizePath } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig(({ command, isPreview, mode }) => {
  const cvFile = fileURLToPath(new URL("./src/assets/dipesh-dura-cv.pdf", import.meta.url));
  const unavailable = fileURLToPath(new URL("./src/cvUnavailable.js", import.meta.url));
  const { VITE_PUBLISH_CV } = loadEnv(mode, fileURLToPath(new URL("./", import.meta.url)), "VITE_PUBLISH_CV");
  const includeCv = (command === "serve" && !isPreview) || VITE_PUBLISH_CV === "true";

  return {
    plugins: [react()],
    server: { strictPort: true },
    resolve: {
      alias: {
        "portfolio-cv": includeCv && existsSync(cvFile) ? normalizePath(cvFile) + "?url" : normalizePath(unavailable),
      },
    },
  };
});
