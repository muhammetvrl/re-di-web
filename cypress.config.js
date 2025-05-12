import { defineConfig } from 'cypress';
import { devServer } from '@cypress/vite-dev-server';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  component: {
    devServer: {
      framework: 'react',
      bundler: 'vite',
      viteConfig: {
        plugins: [
          react()
        ],
        css: {
          modules: false
        }
      }
    },
    specPattern: 'cypress/component/**/*.cy.{js,jsx,ts,tsx}',
    setupNodeEvents(on, config) {
      on('dev-server:start', (options) => devServer(options));
      return config;
    }
  },
  e2e: {
    baseUrl: 'http://localhost:5173',
    setupNodeEvents(on, config) {
      on('dev-server:start', (options) => devServer({
        ...options,
        viteConfig: {
          plugins: [
            react()
          ],
          css: {
            modules: false
          },
          resolve: {
            alias: {
              '@': path.resolve(__dirname, './src')
            }
          }
        }
      }));
      return config;
    },
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}'
  },
  video: false,
  viewportWidth: 1280,
  viewportHeight: 720,
  typescript: {
    configFile: 'tsconfig.cypress.json'
  }
});