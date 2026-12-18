import type { Config } from '@react-router/dev/config'

export default {
  appDirectory: 'src/pages',
  ssr: false, // enable SPA mode
  basename: '/sightread/', // served at piano.techedgeinnovation.com/sightread
} satisfies Config
