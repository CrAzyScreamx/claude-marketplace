import { expect, test } from 'claude-code/testing'

const HEBREW = 'שלום abc 123'
const PROPS = {
  UserMessage: { text: HEBREW, origin: { kind: 'composer' }, isExpanded: true },
  AssistantMessage: { text: HEBREW, isFirstOfReply: true },
} as const

for (const component of ['UserMessage', 'AssistantMessage'] as const) {
  test(`${component}: reorders on the terminal, leaves the other surfaces alone`, async ($, on) => {
    // Stands for the engine: draws whatever text the mod passed on.
    on('ui.render', (_$, e) => {
      const { Text } = _$.ui.resolve(e)
      return <Text>{(e.props as { text: string }).text}</Text>
    })

    for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const) {
      const ui = await $.ui.mount({ plugin: 'rtl-fix', component, surface, props: PROPS[component] } as never)
      const drawn = (await ui.find({ type: 'Text' }))?.text
      expect(`${surface}: ${drawn}`).toBe(`${surface}: ${surface === 'terminal' ? 'abc 123 םולש' : HEBREW}`)
      await ui.unmount()
    }
  })
}
