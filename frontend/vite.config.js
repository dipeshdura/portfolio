import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv, normalizePath } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig(({ command, isPreview, mode }) => {
  const privateCv = fileURLToPath(new URL("./src/assets/dipesh-dura-cv.pdf", import.meta.url));
  const publicCv = fileURLToPath(new URL("./src/assets/dipesh-dura-cv-public.pdf", import.meta.url));
  const unavailable = fileURLToPath(new URL("./src/cvUnavailable.js", import.meta.url));
  const { VITE_PUBLISH_CV } = loadEnv(mode, fileURLToPath(new URL("./", import.meta.url)), "VITE_PUBLISH_CV");
  const isDevServer = command === "serve" && !isPreview;
  const publishCv = VITE_PUBLISH_CV === "true";

  if (!isDevServer && publishCv && !existsSync(publicCv)) {
    throw new Error("VITE_PUBLISH_CV=true requires src/assets/dipesh-dura-cv-public.pdf.");
  }

  const cvFile = isDevServer && !existsSync(publicCv) ? privateCv : publicCv;
  const includeCv = isDevServer || publishCv;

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
