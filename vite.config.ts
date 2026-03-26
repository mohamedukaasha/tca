import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { mochaPlugins } from "@getmocha/vite-plugins";

export default defineConfig(() => {
  return {
	  plugins: [
	    ...mochaPlugins({}),
	    react(),
	    // cloudflare({
	    //   // auxiliaryWorkers: [{ configPath: "/mocha/emails-service/wrangler.json" }],
	    // }),
	  ],
	  server: {
	    allowedHosts: true as const,
	  },
    build: {
      chunkSizeWarningLimit: 5000,
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
