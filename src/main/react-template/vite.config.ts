import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import OAuth from "oauth-1.0a";
import { createHmac } from "node:crypto";

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const rawAppBase = env.VITE_APP_BASE || "/";
  const appBase = `/${rawAppBase.replace(/^\/+|\/+$/g, "")}/`.replace("//", "/");
  const fluigURl = env.FLUIG_URL || env.VITE_FLUIG_URL;

  const config = {
    envPrefix: "__NO_CLIENT_ENV__",
    build: {
      minify: true,
      emptyOutDir: true,
      outDir: "../webapp/resources/js/",
      rollupOptions: {
        output: {
          entryFileNames: "[name].js",
          chunkFileNames: "[name].js",
          assetFileNames: "[name].[ext]",
        },
      },
    },
    base: appBase,
    server: {
      host: "::",
      port: 5174,
      strictPort: false,
    },
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };

  if (command !== "serve") {
    return {
      ...config,
      define: {
        "import.meta.env": JSON.stringify({
          BASE_URL: config.base,
          DEV: false,
          MODE: "production",
          PROD: true,
          SSR: false,
        }),
      },
    };
  }

  const fluigTarget = env.APP_TARGET;

  // OAuth 1.0a executado no lado Node pelo proxy do Vite.
  const oauth = new OAuth({
    consumer: {
      key: env.VITE_CONSUMER_KEY,
      secret: env.VITE_CONSUMER_SECRET,
    },
    signature_method: "HMAC-SHA1",
    hash_function(baseString, key) {
      return createHmac("sha1", key).update(baseString).digest("base64");
    },
  });

  const oauthToken = {
    key: env.VITE_ACCESS_TOKEN,
    secret: env.VITE_TOKEN_SECRET,
  };

  function buildOAuthHeader(url: string, method: string): string {
    const { Authorization } = oauth.toHeader(oauth.authorize({ url, method }, oauthToken));
    return Authorization;
  }

  function withOAuth(options: Record<string, unknown>): Record<string, unknown> {
    return {
      ...options,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      configure: (proxy: any) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        proxy.on("proxyReq", (proxyReq: any, req: any) => {
          const method: string = req.method ?? "GET";
          const fullUrl = `${fluigTarget}${req.url}`;
          proxyReq.setHeader("Authorization", buildOAuthHeader(fullUrl, method));
        });
      },
    };
  }

  return {
    ...config,
    server: {
      ...config.server,
      proxy: {
        "/api": withOAuth({
          target: fluigURl,
          changeOrigin: true,
          secure: false,
          rewrite: (path: string) => path.replace(/^\/api/, "/api"),
        }),
        "/process-management": withOAuth({
          target: fluigURl,
          changeOrigin: true,
          secure: false,
          rewrite: (path: string) => path.replace(/^\/process-management/, "/process-management"),
        }),
        "/content-management": withOAuth({
          target: fluigURl,
          changeOrigin: true,
          secure: false,
          rewrite: (path: string) => path.replace(/^\/content-management/, "/content-management"),
        }),
        "/ecm": withOAuth({
          target: fluigURl,
          changeOrigin: true,
          secure: false,
          rewrite: (path: string) => path.replace(/^\/ecm/, "/ecm"),
        }),
        "/collaboration": withOAuth({
          target: fluigURl,
          changeOrigin: true,
          secure: false,
          rewrite: (path: string) => path.replace(/^\/collaboration/, "/collaboration"),
        }),
        "/ecm-forms": withOAuth({
          target: fluigURl,
          changeOrigin: true,
          secure: false,
          rewrite: (path: string) => path.replace(/^\/ecm-forms/, "/ecm-forms"),
        }),
      },
    },
  };
});
