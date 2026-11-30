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

function githubPagesProxyPlugin() {
  return {
    name: "github-pages-proxy",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const match = req.url?.match(/^(\/web-IDE)?\/ext-resource(\/.*)?$/);
        if (!match) return next();

        const subPath = match[2] || "/";
        const targetUrl = `https://supportive-ide.github.io/symptom-feedback${subPath}`;
        console.log("[Custom Proxy] Forwarding:", req.url, "->", targetUrl);

        try {
          const upstream = await fetch(targetUrl);
          res.statusCode = upstream.status;

          upstream.headers.forEach((value, key) => {
            if (!["content-encoding", "transfer-encoding", "content-length"].includes(key.toLowerCase())) {
              res.setHeader(key, value);
            }
          });

          res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
          res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
          const buffer = Buffer.from(await upstream.arrayBuffer());
          res.end(buffer);
        } catch (err) {
          console.error("[Custom Proxy] Fetch failed:", err);
          res.statusCode = 502;
          res.end("Proxy error");
        }
      });
    },
  };
}

export default defineConfig({
  base: "/web-IDE/",
  plugins: [githubPagesProxyPlugin()],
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