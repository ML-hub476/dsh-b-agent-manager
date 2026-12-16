/* Smoke-run the client bundle against a fake DSH client context and check where Agents registers. */
import fs from 'node:fs'
import vm from 'node:vm'

const PACKAGE = '@ml-hub476/b-dsh-agent-manager'
const RIGHT_TAB_ID = '@ml-hub476/b-dsh-agent-manager/agents'
const artifact = fs.readFileSync(new URL('./client.js', import.meta.url), 'utf8')

let registered
const sandbox = {
  window: { __ModuleLoader__: { load: (entry) => { registered = entry } } },
  console,
  setTimeout,
  clearTimeout,
}
vm.runInNewContext(artifact, sandbox)
if (registered?.id !== PACKAGE) throw new Error('artifact did not register itself')

const created = []
const React = {
  createElement: (type, props) => { created.push({ type, props }); return null },
  useCallback: (fn) => fn,
  useEffect: () => {},
  useId: () => 'id',
  useMemo: (fn) => fn(),
  useState: (value) => [value, () => {}],
}
const exported = registered.factory((name) => (name === 'react' ? React : {}))

function makeContext({ withSidebar }) {
  const slots = []
  const tabTypes = []
  const slotService = {
    inject(_name, fn) { return fn() },
    register(options, component) { slots.push({ options, component }); return () => {} },
  }
  const tabs = { register(definition) { tabTypes.push(definition); return () => {} } }
  const locale = { register() { return () => {} }, bind() { return (key) => key } }
  const sidebarRight = { openTab() {}, isExpanded() { return true } }
  const layout = { selectPanel() {} }
  const ctx = {
    slots: slotService,
    locale,
    sidebarRight,
    layout,
    get(name) {
      return ctx[name]
    },
    effect(fn, label) {
      try {
        const dispose = fn()
        if (typeof dispose === 'function') void dispose
      } catch (error) {
        throw new Error(`${label} threw: ${error.message}`)
      }
    },
    inject(names, callback) {
      if (names.includes('sidebarRightTabs') && !withSidebar) return
      const scope = {
        sidebarRightTabs: tabs,
        slots: slotService,
        effect(fn) { const dispose = fn(); if (typeof dispose === 'function') void dispose },
      }
      callback(scope)
    },
  }
  return { ctx, slots, tabTypes }
}

for (const withSidebar of [true, false]) {
  const { ctx, slots, tabTypes } = makeContext({ withSidebar })
  exported.apply(ctx)
  const names = slots.map((entry) => entry.options.name)
  if (!names.includes('main') || !names.includes('sidebar.panellist')) throw new Error('existing entries missing')
  if (!names.includes('conversation.view')) throw new Error('top View bar entry not registered')
  const view = slots.find((entry) => entry.options.name === 'conversation.view')
  if (view.options.id !== 'agent-manager') throw new Error('top View bar id is wrong')
  if (typeof view.options.label !== 'function' || view.options.locale !== 'agentManager') {
    throw new Error('top View bar metadata is wrong')
  }
  if (withSidebar) {
    if (tabTypes.length !== 1) throw new Error(`expected one right sidebar tab type, got ${tabTypes.length}`)
    const definition = tabTypes[0]
    if (definition.id !== RIGHT_TAB_ID || definition.kind !== 'agent-manager') {
      throw new Error('right sidebar tab definition is wrong')
    }
    if (definition.guide?.[0]?.id !== 'agents') throw new Error('right sidebar guide entry is wrong')
    const body = slots.find((entry) => entry.options.name === 'sidebar.right.pane.tab')
    if (body?.options.key !== RIGHT_TAB_ID) throw new Error('right sidebar body key is wrong')
  } else if (slots.some((entry) => entry.options.name === 'sidebar.right.pane.tab')) {
    throw new Error('right sidebar body registered without the service')
  }
  console.log(withSidebar ? 'with right sidebar: OK' : 'without right sidebar: OK')
}

// The View tab's "Open in right sidebar" control calls the sidebar service with the Agents kind.
{
  const calls = []
  const { ctx, slots } = makeContext({ withSidebar: true })
  ctx.sidebarRight = { openTab(kind) { calls.push(kind) }, isExpanded() { return true } }
  exported.apply(ctx)
  const view = slots.find((entry) => entry.options.name === 'conversation.view')
  created.length = 0
  view.component({ t: (key) => key })
  const panel = created.find((entry) => entry.props?.mode === 'view')?.props
  if (panel === undefined) throw new Error('the View component did not pass mode: view')
  if (panel.onOpenRightSidebar() !== '') throw new Error('open in right sidebar reported a failure')
  if (calls[0] !== 'agent-manager') throw new Error('open in right sidebar did not open the Agents page')
  ctx.sidebarRight.openTab = () => { throw new Error('sidebarRight: no session surface is mounted') }
  if (panel.onOpenRightSidebar() !== 'sidebarNotReady') {
    throw new Error('a missing session did not produce the session hint')
  }
  console.log('view tab open-sidebar control: OK')
}

// The right-sidebar page's "Open full page" control selects the main Agents panel.
{
  const panels = []
  const { ctx, slots } = makeContext({ withSidebar: true })
  ctx.layout = { selectPanel(id) { panels.push(id) } }
  exported.apply(ctx)
  const body = slots.find((entry) => entry.options.name === 'sidebar.right.pane.tab')
  created.length = 0
  body.component({ t: (key) => key })
  const panel = created.find((entry) => entry.props?.mode === 'sidebar')?.props
  if (panel === undefined) throw new Error('the right-sidebar component did not pass mode: sidebar')
  panel.onOpenPage()
  if (panels[0] !== 'agent-manager') throw new Error('open full page did not select the Agents panel')
  console.log('sidebar open-full-page control: OK')
}
