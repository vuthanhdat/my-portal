import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import privateAppsHandler from './api/private-apps'

function localPrivateApiPlugin(): Plugin {
  return {
    name: 'local-private-api',
    configureServer(server) {
      server.middlewares.use('/api/private-apps', async (req, res) => {
        const env = loadEnv(server.config.mode, server.config.root, '')
        if (env.PRIVATE_PORTAL_PASSWORD) {
          process.env.PRIVATE_PORTAL_PASSWORD = env.PRIVATE_PORTAL_PASSWORD
        }
        if (env.PRIVATE_APPS_JSON) {
          process.env.PRIVATE_APPS_JSON = env.PRIVATE_APPS_JSON
        }
        await privateAppsHandler(req, res)
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localPrivateApiPlugin()],
})
