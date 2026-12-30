import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import privateAppsHandler from './api/private-apps'
import defaultThemeHandler from './api/default-theme'
import jishoHandler from './api/jisho'

function localPrivateApiPlugin(): Plugin {
  return {
    name: 'local-private-api',
    configureServer(server) {
      const syncEnv = () => {
        const env = loadEnv(server.config.mode, server.config.root, '')
        if (env.PRIVATE_PORTAL_PASSWORD) {
          process.env.PRIVATE_PORTAL_PASSWORD = env.PRIVATE_PORTAL_PASSWORD
        }
        if (env.PRIVATE_APPS_JSON) {
          process.env.PRIVATE_APPS_JSON = env.PRIVATE_APPS_JSON
        }
        if (env.DEFAULT_THEME) {
          process.env.DEFAULT_THEME = env.DEFAULT_THEME
        }
      }

      server.middlewares.use('/api/private-apps', async (req, res) => {
        syncEnv()
        await privateAppsHandler(req, res)
      })

      server.middlewares.use('/api/default-theme', async (req, res) => {
        syncEnv()
        await defaultThemeHandler(req, res)
      })

      server.middlewares.use('/api/jisho', async (req, res) => {
        await jishoHandler(req, res)
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localPrivateApiPlugin()],
})
