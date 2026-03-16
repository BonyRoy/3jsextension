import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isExtension = mode === 'extension'
  return {
    plugins: [react()],
    base: isExtension ? '/' : '/',
    build: isExtension
      ? {
          outDir: 'extension',
          emptyOutDir: false,
          rollupOptions: {
            input: resolve(__dirname, 'index.html'),
            output: {
              entryFileNames: 'assets/[name].js',
              chunkFileNames: 'assets/[name].js',
              assetFileNames: 'assets/[name].[ext]',
            },
          },
        }
      : undefined,
  }
})
