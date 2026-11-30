// import { defineConfig } from 'vite';

// export default defineConfig({
//   base: "/web-IDE/",
//   build: {
//     outDir: "docs",
//     emptyOutDir: true,
//   },
//   server: {
//     headers: {
//       "Cross-Origin-Opener-Policy": "same-origin",
//       "Cross-Origin-Embedder-Policy": "require-corp",
//     },
//     proxy: {
//       "^(/web-IDE)?/ext-resource": {
//         target: "https://supportive-ide.github.io",
//         changeOrigin: true,
//         rewrite: (path) =>
//           path.replace(/^(\/web-IDE)?\/ext-resource/, "/symptom-feedback"),
//         configure: (proxy) => {
//           proxy.on("proxyRes", (proxyRes) => {
//             proxyRes.headers["cross-origin-resource-policy"] = "same-origin";
//           });
//         },
//       },
//     },
//   },
//   worker: {
//     format: "es",
//   },
// });

import { defineConfig } from "vite";

export default defineConfig({
  base: "/web-IDE/",
  build: {
    outDir: "docs",
    emptyOutDir: true,
  },
  server: {
    headers: {
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
    },
  },
  worker: {
    format: "es",
  },
});

// export default defineConfig({
//     base: "https://supportive-ide.github.io/web-IDE/",
//     build: {
//         outDir: 'docs',
//         emptyOutDir: true,
//     },
//     server: { // Needed to enable webworker for input in pyodide
//         headers: {
//             "Cross-Origin-Opener-Policy": "same-origin", 
//             "Cross-Origin-Embedder-Policy": "require-corp"
//         }
//     },
//     worker: {
//         format: "es"
//     },
// })