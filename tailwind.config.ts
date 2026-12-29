import type { Config } from 'tailwindcss'
import colors from 'tailwindcss/colors'
import tailwindPeerNext from '@storefront-ui/tw-plugin-peer-next'

// Same idea as the storefront (apps/web/tailwind.config.ts): the Storefront UI preset plus a
// theme with semantic colour names. Components use `primary-*`, `neutral-*` and `negative-*`
// and never hard-coded hex values.
export default {
  content: [
    './components/**/*.vue',
    './pages/**/*.vue',
    './layouts/**/*.vue',
    './app.vue',
    './node_modules/@storefront-ui/vue/dist/**/*.{js,mjs}',
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.indigo,
        secondary: colors.emerald,
        neutral: colors.zinc,
        negative: colors.rose,
      },
    },
  },
  plugins: [tailwindPeerNext],
} satisfies Config
