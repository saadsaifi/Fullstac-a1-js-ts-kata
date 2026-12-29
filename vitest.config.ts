import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // `fs` lets the Vue compiler resolve the imported `KataCardProps` type from types.ts.
  plugins: [vue({ script: { fs: { fileExists: fs.existsSync, readFile: (f: string) => fs.readFileSync(f, 'utf-8'), realpath: fs.realpathSync } } })],
  resolve: { alias: { '~': path.resolve(__dirname) } },
  test: { environment: 'happy-dom' },
})
