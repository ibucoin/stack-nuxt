import { defineConfig, presetIcons } from 'unocss'

export default defineConfig({
  presets: [
    presetIcons({
      collections: {
        lucide: () => import('@iconify-json/lucide').then(i => i.default),
      },
    }),
  ],
})
