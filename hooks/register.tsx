import type { Register, ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

const MAGENTA = '#c9006c'

const { theme, problems } = makeColors({
  label: 'Klub des Looser',
  only: 'dark',
  roles: { accent: '#ff1e8c', danger: '#ff4d3d', success: '#3ecf7a', warning: '#ffd100', pro: '#b57bff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a090b',
        'surface-1': '#121013',
        'surface-2': '#19161b',
        'surface-3': '#201c22',
        'text-primary': '#f7f5f7',
        'text-secondary': '#cdc7cd',
        'text-muted': '#a49ca4',
      },
    },
  },
})

const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'jersey', glass: { blur: 0, tint: '#0a090b', opacity: 0.4 } },
}

// The person's bubble: one brush stroke, dry at both ends.
const BRUSH: ThemeMessageRule = {
  color: '#ffffff',
  backgroundColor: MAGENTA,
  paddingX: 26,
  paddingY: 12,
  fill: {
    vector: {
      viewBox: 96,
      slice: 24,
      paths: [
        {
          d: 'M10 2L40 0L70 2L95 1L84 6L92 10L82 14L96 19L86 26L90 40L85 54L93 68L84 74L96 80L80 84L88 90L72 94L40 96L20 94L1 95L12 89L3 84L14 78L0 73L11 66L6 52L12 38L4 26L13 20L1 14L14 9Z',
          color: MAGENTA,
        },
      ],
    },
  },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Heading: { fontWeight: 'bold', italic: true, letterSpacing: 0.6 },
    UserMessage: [
      { ...BRUSH, rotate: -0.6 },
      { ...BRUSH, rotate: 0.5 },
    ],
    AssistantMessage: { color: '#f7f5f7', backgroundColor: '#0a090bee', radius: 6, paddingX: 14, paddingY: 8 },
    ToolUse: {
      color: '#cdc7cd',
      backgroundColor: '#19161bee',
      radius: 4,
      paddingX: 8,
    },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      await $.theme.set(LOOK)
    } catch (error) {
      // A build that doesn't take `style` still gets the colors and the scene.
      $.ui.log(String(error))
      await $.theme.set(BASE)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Coups de pinceau magenta et jaunes du maillot Klub des Looser" />
  })
}
