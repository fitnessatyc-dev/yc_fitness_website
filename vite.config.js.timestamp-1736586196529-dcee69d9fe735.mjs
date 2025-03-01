// vite.config.js
import { defineConfig } from "file:///D:/YC/yc_finess_web/node_modules/vite/dist/node/index.js";
import react from "file:///D:/YC/yc_finess_web/node_modules/@vitejs/plugin-react/dist/index.mjs";
import { VitePWA } from "file:///D:/YC/yc_finess_web/node_modules/vite-plugin-pwa/dist/index.js";
var vite_config_default = defineConfig({
  server: {
    proxy: {
      "^/v2/api/.*": {
        target: "https://odoo.ycfitness.xyz",
        // target: 'https://odoo.yc.fitness',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, "")
      },
      "^/mail/.*": {
        target: "https://odoo.ycfitness.xyz",
        // target: 'https://odoo.yc.fitness',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\//, "")
      },
      "^/web/.*": {
        target: "https://odoo.ycfitness.xyz",
        // target: 'https://odoo.yc.fitness',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\//, "")
      }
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
    }
  },
  plugins: [
    react(),
    VitePWA({
      strategies: "injectManifest",
      injectManifest: {
        rollupFormat: "iife"
      },
      registerType: "autoUpdate",
      srcDir: "src",
      filename: "sw.js",
      devOptions: {
        enabled: true,
        type: "module"
      }
    })
  ]
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxZQ1xcXFx5Y19maW5lc3Nfd2ViXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJEOlxcXFxZQ1xcXFx5Y19maW5lc3Nfd2ViXFxcXHZpdGUuY29uZmlnLmpzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9EOi9ZQy95Y19maW5lc3Nfd2ViL3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSdcclxuaW1wb3J0IHJlYWN0IGZyb20gJ0B2aXRlanMvcGx1Z2luLXJlYWN0J1xyXG5pbXBvcnQgeyBWaXRlUFdBIH0gZnJvbSAndml0ZS1wbHVnaW4tcHdhJ1xyXG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xyXG4vLyBzZXJ2ZXI6IHtcclxuLy8gICBwcm94eToge1xyXG4vLyAgICAgJy9hcGknOidodHRwOi8vMTU5LjIyMy43NC40MTo4MDY5JyxcclxuLy8gICB9LFxyXG4vLyB9LFxyXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xyXG4gIHNlcnZlcjoge1xyXG4gICAgcHJveHk6IHtcclxuICAgICAgJ14vdjIvYXBpLy4qJzoge1xyXG4gICAgICAgIHRhcmdldDogJ2h0dHBzOi8vb2Rvby55Y2ZpdG5lc3MueHl6JyxcclxuICAgICAgICAvLyB0YXJnZXQ6ICdodHRwczovL29kb28ueWMuZml0bmVzcycsXHJcbiAgICAgICAgY2hhbmdlT3JpZ2luOiB0cnVlLFxyXG4gICAgICAgIHNlY3VyZTogZmFsc2UsXHJcbiAgICAgICAgcmV3cml0ZTogKHBhdGgpID0+IHBhdGgucmVwbGFjZSgvXlxcL2FwaS8sICcnKSxcclxuICAgICAgICBcclxuICAgICAgfSxcclxuICAgICAgJ14vbWFpbC8uKic6IHtcclxuICAgICAgICB0YXJnZXQ6ICdodHRwczovL29kb28ueWNmaXRuZXNzLnh5eicsXHJcbiAgICAgICAgLy8gdGFyZ2V0OiAnaHR0cHM6Ly9vZG9vLnljLmZpdG5lc3MnLFxyXG4gICAgICAgIGNoYW5nZU9yaWdpbjogdHJ1ZSxcclxuICAgICAgICBzZWN1cmU6IGZhbHNlLFxyXG4gICAgICAgIHJld3JpdGU6IChwYXRoKSA9PiBwYXRoLnJlcGxhY2UoL15cXC8vLCAnJyksXHJcbiAgICAgICAgXHJcbiAgICAgIH0sXHJcbiAgICAgICdeL3dlYi8uKic6IHtcclxuICAgICAgICB0YXJnZXQ6ICdodHRwczovL29kb28ueWNmaXRuZXNzLnh5eicsXHJcbiAgICAgICAgLy8gdGFyZ2V0OiAnaHR0cHM6Ly9vZG9vLnljLmZpdG5lc3MnLFxyXG4gICAgICAgIGNoYW5nZU9yaWdpbjogdHJ1ZSxcclxuICAgICAgICBzZWN1cmU6IGZhbHNlLFxyXG4gICAgICAgIHJld3JpdGU6IChwYXRoKSA9PiBwYXRoLnJlcGxhY2UoL15cXC8vLCAnJyksXHJcbiAgICAgICAgXHJcbiAgICAgIH0sXHJcbiAgICAgIC8vICdeL3dlYnNvY2tldCc6IHtcclxuICAgICAgLy8gICB0YXJnZXQ6ICcvMTU5LjIyMy43NC40MTo4MDcyJyxcclxuICAgICAgLy8gICAvLyBjaGFuZ2VPcmlnaW46IHRydWUsXHJcbiAgICAgIC8vICAgd3M6IHRydWUsXHJcbiAgICAgIC8vICAgaGVhZGVyczp7XHJcbiAgICAgIC8vICAgICAnT3JpZ2luJzogJ2h0dHA6Ly8xNTkuMjIzLjc0LjQxOjgwNzInXHJcbiAgICAgIC8vICAgfSxcclxuICAgICAgLy8gICBsb2dMZXZlbDogJ2RlYnVnJywgLy8gT3B0aW9uYWw6IEVuYWJsZSBsb2dnaW5nXHJcbiAgICAgIC8vICAgcmV3cml0ZTogKHBhdGgpID0+IHBhdGgucmVwbGFjZSgvXlxcL3dlYnNvY2tldC8sICcvJyksIC8vIFN0cmlwICcvd2Vic29ja2V0JyBwcmVmaXhcclxuICAgICAgLy8gfVxyXG4gICAgfSxcclxuICB9LFxyXG4gIHBsdWdpbnM6IFtyZWFjdCgpLCBWaXRlUFdBKHtcclxuICAgIHN0cmF0ZWdpZXM6ICdpbmplY3RNYW5pZmVzdCcsXHJcbiAgICAgIGluamVjdE1hbmlmZXN0OiB7XHJcbiAgICAgICAgcm9sbHVwRm9ybWF0OiAnaWlmZScsXHJcbiAgICAgIH0sXHJcbiAgICAgIHJlZ2lzdGVyVHlwZTogJ2F1dG9VcGRhdGUnLFxyXG4gICAgICBzcmNEaXI6ICdzcmMnLFxyXG4gICAgICBmaWxlbmFtZTogJ3N3LmpzJyxcclxuXHJcbiAgICAgIGRldk9wdGlvbnM6IHtcclxuICAgICAgICBlbmFibGVkOiB0cnVlLFxyXG4gICAgICAgIHR5cGU6IFwibW9kdWxlXCJcclxuICAgICAgfSxcclxuICB9KSxcclxuICBcclxuICBdLFxyXG59KSJdLAogICJtYXBwaW5ncyI6ICI7QUFBaVAsU0FBUyxvQkFBb0I7QUFDOVEsT0FBTyxXQUFXO0FBQ2xCLFNBQVMsZUFBZTtBQU94QixJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUMxQixRQUFRO0FBQUEsSUFDTixPQUFPO0FBQUEsTUFDTCxlQUFlO0FBQUEsUUFDYixRQUFRO0FBQUE7QUFBQSxRQUVSLGNBQWM7QUFBQSxRQUNkLFFBQVE7QUFBQSxRQUNSLFNBQVMsQ0FBQyxTQUFTLEtBQUssUUFBUSxVQUFVLEVBQUU7QUFBQSxNQUU5QztBQUFBLE1BQ0EsYUFBYTtBQUFBLFFBQ1gsUUFBUTtBQUFBO0FBQUEsUUFFUixjQUFjO0FBQUEsUUFDZCxRQUFRO0FBQUEsUUFDUixTQUFTLENBQUMsU0FBUyxLQUFLLFFBQVEsT0FBTyxFQUFFO0FBQUEsTUFFM0M7QUFBQSxNQUNBLFlBQVk7QUFBQSxRQUNWLFFBQVE7QUFBQTtBQUFBLFFBRVIsY0FBYztBQUFBLFFBQ2QsUUFBUTtBQUFBLFFBQ1IsU0FBUyxDQUFDLFNBQVMsS0FBSyxRQUFRLE9BQU8sRUFBRTtBQUFBLE1BRTNDO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQVdGO0FBQUEsRUFDRjtBQUFBLEVBQ0EsU0FBUztBQUFBLElBQUMsTUFBTTtBQUFBLElBQUcsUUFBUTtBQUFBLE1BQ3pCLFlBQVk7QUFBQSxNQUNWLGdCQUFnQjtBQUFBLFFBQ2QsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxjQUFjO0FBQUEsTUFDZCxRQUFRO0FBQUEsTUFDUixVQUFVO0FBQUEsTUFFVixZQUFZO0FBQUEsUUFDVixTQUFTO0FBQUEsUUFDVCxNQUFNO0FBQUEsTUFDUjtBQUFBLElBQ0osQ0FBQztBQUFBLEVBRUQ7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
