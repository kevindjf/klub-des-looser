import { expect, test } from 'claude-code/testing'

test('the look is set at session start', async ($, on) => {
  const sets: unknown[] = []
  on('theme.set', (_, e) => {
    sets.push(e)
    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  // One set: the full look was accepted, with no fallback.
  expect(sets.length).toBe(1)
  expect(JSON.stringify(sets[0]).includes('UserMessage')).toBe(true)
})

test('the jersey scene draws on desktop', async $ => {
  const ui = await $.ui.mount({
    plugin: 'klub-des-looser',
    component: 'Backdrop',
    requestId: 'backdrop',
    surface: 'desktop',
    props: { scene: 'jersey', plugin: 'klub-des-looser' },
  } as never)

  expect(await ui.find({ type: 'Svg' })).toBeDefined()
  await ui.unmount()
})
