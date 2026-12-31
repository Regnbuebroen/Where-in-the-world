import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// 导入自动导包的插件
import AutoImport from 'unplugin-auto-import/vite'

// 导入自动导入vue组件的插件
import Components from 'unplugin-vue-components/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/Where-in-the-world/',
  plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
      // imports用来指定需要自动导入的包
      imports: ['vue', 'vue-router', 'pinia'],

      // 自动声明类型描述文件
      dts: "./src/types/auto-imports.d.ts",

      // 指定目录，目录的模块会被自动录入
      dirs: ['./src/**/*'],

      // 是否支持在vue模板中使用
      vueTemplate: true,
    }),
    Components({
      dts: "./src/types/components.d.ts",
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
