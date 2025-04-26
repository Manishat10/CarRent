import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { configDefaults } from "vitest/config";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
    ],
    server: {
        port: 3000,
        open: true,
        proxy: {
            "/api": "http://localhost:8000"
        },
        hmr: {
            protocol: "ws",
            host: "localhost",
            port: 3000
        }
    },
    test: {   // ✅ MOVED HERE — not inside server
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/setupTests.ts', // (also check the filename typo maybe? you wrote "sTests" instead of "setupTests")
        exclude: [...configDefaults.exclude, 'e2e/*'],
    }
});
