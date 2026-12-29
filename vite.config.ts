import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages 상대 경로 배포 지원
export default defineConfig({
  base: './',
  plugins: [react()],
});
