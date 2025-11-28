import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from "vite-plugin-dts"
import UnoCSS from 'unocss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    dts({
      tsconfigPath: './tsconfig.app.json',
      include: "./package",
      copyDtsFiles: true,
      insertTypesEntry: true,
    }),
    UnoCSS(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  build: {
    outDir: 'lib',
    rollupOptions: {
      external: ['unocss'],
      output: {
        globals: {
          'unocss': 'unocss'
        }
      }
    },
    lib: {
      entry: 'package/index.ts',
      name: 'unocss-preset-el-plus',
      fileName: 'index'
    }
  }
})
