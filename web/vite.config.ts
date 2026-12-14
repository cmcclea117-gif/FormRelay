import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // `npm run build` drops the app where ASP.NET Core serves static files from.
  build: { outDir: '../src/FormRelay.Api/wwwroot', emptyOutDir: true },
  // `npm run dev` proxies API calls to the running ASP.NET Core process.
  // The dev server is for this machine only. Keep it on localhost: a Vite dev server reachable from the network
  // (--host, or a host of true or 0.0.0.0) has been exploited in the wild. Share a production build instead.
  server: { host: 'localhost', proxy: { '/api': 'http://localhost:5105' } },
})
