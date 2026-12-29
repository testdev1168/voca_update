import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// GitHub Pages 배포 시(저장소 voca_update)에는 base를 /voca_update/로 설정
// GITHUB_ACTIONS 환경변수는 Actions에서 자동 설정됨
const isPages = process.env.GITHUB_ACTIONS === 'true';
const base = isPages ? '/voca_update/' : './';

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // PWA 플러그인에도 base를 알려 manifest의 scope/start_url이 일치하게 함
      base,
      includeAssets: ['icon.svg', 'icon-192.png', 'icon-512.png'],
      manifest: {
        id: base,
        name: '보카그래머 | 매일의 영어를 실력으로',
        short_name: '보카그래머',
        description: '문법, 어휘, 리스닝, 독해, 스피킹을 한곳에서 꾸준히 학습하는 영어 학습 앱',
        theme_color: '#172033',
        background_color: '#f6f7f9',
        display: 'standalone',
        scope: base,
        start_url: base,
        orientation: 'portrait',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/cdn\.jsdelivr\.net\/gh\/orioncactus\/pretendard\//i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'pretendard-cache',
              expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
});
