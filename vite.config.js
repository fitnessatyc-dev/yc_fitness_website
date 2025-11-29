import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
// https://vitejs.dev/config/
// server: {
//   proxy: {
//     '/api':'http://159.223.74.41:8069',
//   },
// },
export default defineConfig({
  server: {
    proxy: {
      '^/api/.*': {
        target: 'https://odoo.ycfitness.xyz',
        // target: 'https://node.ycfitness.xyz',
        // target: 'https://odoo.yc.fitness',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\//, ''),
        
      },
      '^/v2/api/.*': {
        target: 'https://odoo.ycfitness.xyz',
        // target: 'https://node.ycfitness.xyz',
        // target: 'https://odoo.yc.fitness',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ''),
        
      },
      '^/mail/.*': {
        target: 'https://odoo.ycfitness.xyz',
        // target: 'https://node.ycfitness.xyz',
        // target: 'https://odoo.yc.fitness',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\//, ''),
        
      },
      '^/web/.*': {
        target: 'https://odoo.ycfitness.xyz',
        // target: 'https://node.ycfitness.xyz',
        // target: 'https://odoo.yc.fitness',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\//, ''),
        
      },
      // '^/websocket': {
      //   target: '/159.223.74.41:8072',
      //   // changeOrigin: true,
      //   ws: true,
      //   headers:{
      //     'Origin': 'http://159.223.74.41:8072'
      //   },
      //   logLevel: 'debug', // Optional: Enable logging
      //   rewrite: (path) => path.replace(/^\/websocket/, '/'), // Strip '/websocket' prefix
      // }
    },
  },
  plugins: [react(), VitePWA({
    strategies: 'injectManifest',
      injectManifest: {
        rollupFormat: 'iife',
      },
      registerType: 'autoUpdate',
      srcDir: 'src',
      filename: 'sw.js',

      devOptions: {
        enabled: true,
        type: "module"
      },
  }),
  
  ],
})