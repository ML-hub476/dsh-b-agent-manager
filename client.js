window.__ModuleLoader__.load({
  id: '@ml-hub476/b-dsh-agent-manager',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useId, useMemo, useRef, useState } = React

    /** The sidebar row id and the matching key of the main panel it opens. */
    const PANEL_ID = 'agent-manager'
    /** The right-sidebar page kind, named when that page is opened. */
    const RIGHT_KIND = 'agent-manager'
    /** The right-sidebar page implementation id; also the key its body registers under. */
    const RIGHT_TAB_ID = '@ml-hub476/b-dsh-agent-manager/agents'
    /** Locale dictionary namespace owned by this plugin. */
    const NS = 'agentManager'
    const REQUEST_HEADERS = { 'x-dsh-agent-manager': '1' }
    /** Shipped presets publish no name; their copy lives in the dictionaries. */
    const BUILT_IN_KEYS = {
      standard: ['presetStandardName', 'presetStandardDescription'],
      chat: ['presetChatName', 'presetChatDescription'],
      ptc: ['presetPtcName', 'presetPtcDescription'],
      minimal: ['presetMinimalName', 'presetMinimalDescription'],
      cordis: ['presetCordisName', 'presetCordisDescription'],
    }

    /** English copy; also the fallback when a key is missing. */
    const en = {
      panel: 'Agents',
      openRightSidebar: 'Show in right sidebar',
      openRightSidebarTitle: 'Show the Agents list in this conversation’s right sidebar',
      openFullPage: 'Open full page',
      openFullPageTitle: 'Open the Agents list as a full page',
      sidebarNotReady: 'The right sidebar is not ready yet — click again.',
      sidebarUnavailable: 'The right sidebar is not available in this app.',
      sidebarOpeningFailed: 'The right sidebar could not be opened.',
      openPageFailed: 'The Agents page could not be opened.',
      rightSidebarGuide: 'Every agent preset and its plugins.',
      title: 'Agents',
      intro: 'Every agent this app can run: what it is for, which one new tasks start with, and what it is made of.',
      search: 'Filter agents',
      searchPlaceholder: 'Filter by name, id, or description',
      refresh: 'Refresh',
      refreshing: 'Refreshing…',
      loading: 'Reading your agents…',
      readError: 'The agent list could not be read.',
      retry: 'Try again',
      unavailable: 'The agent preset registry is not running in this app, so the list cannot be shown.',
      unavailableHint: 'Restart DeepSeek Harness after installing this plugin, or check the active profile.',
      builtInGroup: 'Built-in',
      customGroup: 'Custom',
      oneAgent: '1 agent',
      agentsCount: '{n} agents',
      inUse: 'New task default',
      setDefault: 'Set as new task default',
      settingDefault: 'Saving…',
      newTask: 'New task with this agent',
      brokenBadge: 'Failed to load',
      noDescription: 'No description.',
      showConfig: 'View configuration',
      hideConfig: 'Hide configuration',
      configLoading: 'Reading the configuration…',
      configFailed: 'The configuration could not be read.',
      showPlugins: 'Plugins ({n})',
      hidePlugins: 'Hide plugins',
      pluginOff: 'off',
      pluginConditional: 'conditional',
      pluginConditionHint: 'Turned on or off by a rule: {rule}',
      copyId: 'Copy id',
      copied: 'Copied',
      copyFailed: 'Could not copy to the clipboard.',
      noMatch: 'No agent matches this filter.',
      clearFilter: 'Clear filter',
      empty: 'No agents are declared in this profile.',
      dismiss: 'Dismiss',
      tip: 'To create or change an agent, start a task in Creator mode and describe what you want. Custom agents are installed as plugins.',
      mcpTitle: 'Shared MCP servers (app-wide)',
      mcpIntro: 'MCP (Model Context Protocol) connects agents to outside tools and data. The recommended way is to bind a server to the agent that uses it — it is then listed on that agent’s card above. The servers here are shared app-wide instead: added in Settings or by plugins.',
      mcpUnavailable: 'The MCP manager is not running in this app, so shared servers cannot be listed.',
      mcpEmpty: 'No shared server — every MCP connection is bound to an agent.',
      mcpReadError: 'The MCP server list could not be read.',
      mcpTools: '{n} tools',
      mcpOneTool: '1 tool',
      mcpStateConnected: 'Connected',
      mcpStateConnecting: 'Connecting…',
      mcpStateReconnecting: 'Reconnecting (attempt {n} of {max})',
      mcpStateWaiting: 'Waiting for a credential',
      mcpStateFailed: 'Stopped',
      mcpStateDisabled: 'Turned off',
      mcpStateClosed: 'Closed',
      mcpStateUnknown: 'Unknown state',
      mcpRemoved: 'removed',
      mcpRestart: 'Restart',
      mcpRestarting: 'Restarting…',
      agentMcp: 'MCP ({n})',
      agentMcpTitle: 'MCP servers bound to this agent',
      agentMcpUnnamed: 'unnamed server',
      pluginMcp: 'MCP',
      presetStandardName: 'Standard mode',
      presetStandardDescription:
        'Work with code, files, and information. Suitable for most tasks, with search, editing, terminal commands, and other tools available as needed.',
      presetChatName: 'Chat mode',
      presetChatDescription:
        'A plain conversation with web search and automatic context compaction. No code, file, or terminal tools.',
      presetPtcName: 'PTC mode',
      presetPtcDescription:
        'Includes all Standard mode capabilities. Better suited to tasks that call tools in batches and then filter, organize, deduplicate, count, or summarize the results.',
      presetMinimalName: 'Minimal mode',
      presetMinimalDescription:
        'The agent uses a terminal and image reading, with context compaction. Useful for testing and comparing its basic performance.',
      presetCordisName: 'Creator mode',
      presetCordisDescription:
        'Customize DSH through conversation. Let the agent write plugins that add features or UI, or combine tools and prompts to create your own mode.',
    }

    /** Simplified Chinese copy, with the same keys as the English dictionary. */
    const zh = {
      panel: '智能体',
      openRightSidebar: '在右侧栏显示',
      openRightSidebarTitle: '在本次对话的右侧栏中显示智能体列表',
      openFullPage: '打开完整页面',
      openFullPageTitle: '以完整页面的形式打开智能体列表',
      sidebarNotReady: '右侧栏还没准备好——请再点一次。',
      sidebarUnavailable: '此应用中没有可用的右侧栏。',
      sidebarOpeningFailed: '无法打开右侧栏。',
      openPageFailed: '无法打开智能体的完整页面。',
      rightSidebarGuide: '每个 Agent 预设及其插件。',
      title: '智能体',
      intro: '这个应用可以运行的所有智能体：各自用来做什么、新任务默认用哪一个、由哪些插件组成。',
      search: '筛选智能体',
      searchPlaceholder: '按名称、ID 或描述筛选',
      refresh: '刷新',
      refreshing: '正在刷新…',
      loading: '正在读取智能体…',
      readError: '无法读取智能体列表。',
      retry: '重试',
      unavailable: '此应用中没有运行 Agent 预设注册表，所以无法显示列表。',
      unavailableHint: '安装这个插件后请重启 DeepSeek Harness，或检查当前 profile。',
      builtInGroup: '内置',
      customGroup: '自定义',
      oneAgent: '1 个智能体',
      agentsCount: '{n} 个智能体',
      inUse: '新任务默认',
      setDefault: '设为新任务默认',
      settingDefault: '正在保存…',
      newTask: '用这个智能体开始新任务',
      brokenBadge: '加载失败',
      noDescription: '暂无描述。',
      showConfig: '查看配置',
      hideConfig: '隐藏配置',
      configLoading: '正在读取配置…',
      configFailed: '无法读取该配置。',
      showPlugins: '插件（{n}）',
      hidePlugins: '隐藏插件',
      pluginOff: '关闭',
      pluginConditional: '按条件',
      pluginConditionHint: '由规则决定是否开启：{rule}',
      copyId: '复制 ID',
      copied: '已复制',
      copyFailed: '无法复制到剪贴板。',
      noMatch: '没有匹配这个筛选的智能体。',
      clearFilter: '清除筛选',
      empty: '当前 profile 中没有声明任何智能体。',
      dismiss: '关闭',
      tip: '要创建或修改智能体，请用创造模式开始一个任务并描述你的需求。自定义智能体以插件形式安装。',
      mcpTitle: '共享 MCP 服务器（全局）',
      mcpIntro: 'MCP（模型上下文协议）把智能体连接到外部工具和数据。推荐的做法是把服务器绑定在用它的智能体上——它会显示在上面那个智能体的卡片里。这里列出的是全局共享的服务器：在设置里添加，或由插件带来。',
      mcpUnavailable: '此应用中没有运行 MCP 管理器，所以无法列出共享服务器。',
      mcpEmpty: '没有共享服务器——每个 MCP 连接都绑定在某个智能体上。',
      mcpReadError: '无法读取 MCP 服务器列表。',
      mcpTools: '{n} 个工具',
      mcpOneTool: '1 个工具',
      mcpStateConnected: '已连接',
      mcpStateConnecting: '正在连接…',
      mcpStateReconnecting: '正在重连（第 {n} 次，共 {max} 次）',
      mcpStateWaiting: '等待凭据',
      mcpStateFailed: '已停止',
      mcpStateDisabled: '已关闭',
      mcpStateClosed: '已断开',
      mcpStateUnknown: '状态未知',
      mcpRemoved: '已移除',
      mcpRestart: '重启',
      mcpRestarting: '正在重启…',
      agentMcp: 'MCP（{n}）',
      agentMcpTitle: '绑定在这个智能体上的 MCP 服务器',
      agentMcpUnnamed: '未命名服务器',
      pluginMcp: 'MCP',
      presetStandardName: '标准模式',
      presetStandardDescription: '处理代码、文件和资料，适合大多数任务。Agent 会按需使用检索、编辑和终端等工具。',
      presetChatName: '聊天模式',
      presetChatDescription: '纯对话模式：聊天和网页搜索，支持自动压缩上下文，不带代码、文件或终端工具。',
      presetPtcName: 'PTC 模式',
      presetPtcDescription: '包含标准模式的所有能力，更适合批量调用工具，并对结果进行筛选、整理、去重、统计或汇总的任务。',
      presetMinimalName: '极简模式',
      presetMinimalDescription: 'Agent 使用终端和图片读取工具，并支持上下文压缩，适合测试和对比其基础表现。',
      presetCordisName: '创造模式',
      presetCordisDescription: '用对话定制 DSH：让 Agent 编写插件，添加新功能或界面；也能组合工具和提示词，创建自己的模式。',
    }

    /** All styling lives here; class names are prefixed to stay out of the app's way. */
    const STYLES = `
      .dsam-page { box-sizing: border-box; height: 100%; overflow: auto; padding: 28px clamp(20px, 4vw, 48px) 48px; color: var(--dsw-alias-label-primary); }
      .dsam-page-view { padding-bottom: calc(var(--dsh-composer-height, 0px) + 48px); }
      .dsam-page-compact { padding: 16px 12px 28px; }
      .dsam-page-compact .dsam-inner { gap: 14px; }
      .dsam-page-compact .dsam-head { flex-direction: column; align-items: stretch; gap: 10px; }
      .dsam-page-compact .dsam-title { font-size: 19px; }
      .dsam-page-compact .dsam-intro { display: none; }
      .dsam-page-compact .dsam-tools { width: 100%; flex-wrap: wrap; }
      .dsam-page-compact .dsam-search { flex: 1 1 100%; min-width: 0; }
      .dsam-page-compact .dsam-cards { grid-template-columns: minmax(0, 1fr); }
      .dsam-page-compact .dsam-card { padding: 12px 12px 10px; }
      .dsam-page-compact .dsam-mcp-intro { max-width: none; }
      .dsam-inner { display: flex; flex-direction: column; gap: 20px; max-width: 960px; margin: 0 auto; }
      .dsam-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
      .dsam-heading { min-width: 0; }
      .dsam-title { margin: 0; font-size: 24px; line-height: 1.3; font-weight: 600; letter-spacing: -0.01em; }
      .dsam-intro { margin: 6px 0 0; max-width: 580px; font-size: 13.5px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }
      .dsam-tools { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .dsam-search { display: flex; align-items: center; gap: 8px; flex: 1 1 220px; min-width: 0; height: 34px; padding: 0 11px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); }
      .dsam-search:focus-within { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .dsam-search input { flex: 1; min-width: 0; border: none; outline: none; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13.5px; }
      .dsam-search input::placeholder { color: var(--dsw-alias-label-secondary); opacity: .8; }
      .dsam-btn { display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; cursor: pointer; white-space: nowrap; }
      .dsam-btn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
      .dsam-btn:disabled { opacity: .5; cursor: default; }
      .dsam-btn-small { height: 28px; padding: 0 10px; font-size: 12.5px; border-radius: 8px; }
      .dsam-btn-primary { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-brand-primary); color: var(--dsw-alias-label-primary-inverted, #fff); }
      .dsam-btn-primary:hover:not(:disabled) { background: var(--dsw-alias-brand-primary); opacity: .9; }
      .dsam-btn:focus-visible, .dsam-link:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .dsam-group { display: flex; flex-direction: column; gap: 10px; }
      .dsam-group-head { display: flex; align-items: baseline; gap: 8px; margin-top: 4px; }
      .dsam-group-title { margin: 0; font-size: 12px; line-height: 18px; font-weight: 600; letter-spacing: .03em; text-transform: uppercase; color: var(--dsw-alias-label-secondary); }
      .dsam-group-count { font-size: 12px; color: var(--dsw-alias-label-secondary); opacity: .8; }
      .dsam-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr)); gap: 10px; margin: 0; padding: 0; list-style: none; }
      .dsam-card { display: flex; flex-direction: column; gap: 9px; padding: 14px 16px 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); min-width: 0; }
      .dsam-card-active { border-color: var(--dsw-alias-brand-primary); box-shadow: 0 0 0 1px var(--dsw-alias-brand-primary) inset; }
      .dsam-card-broken { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 45%, var(--dsw-alias-border-l1)); }
      .dsam-card-wide { grid-column: 1 / -1; }
      .dsam-card-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .dsam-name { font-size: 14.5px; font-weight: 600; line-height: 22px; overflow-wrap: anywhere; }
      .dsam-id { padding: 0 6px; border-radius: 5px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); font-family: var(--ds-font-family-code); font-size: 11.5px; line-height: 18px; max-width: 100%; overflow-wrap: anywhere; }
      .dsam-tag { padding: 0 8px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 18px; white-space: nowrap; }
      .dsam-tag-default { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-brand-primary); color: var(--dsw-alias-label-primary-inverted, #fff); }
      .dsam-tag-broken { border-color: transparent; color: var(--dsw-alias-state-error-primary); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }
      .dsam-desc { margin: 0; font-size: 13px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }
      .dsam-broken-reason { margin: 0; font-size: 12.5px; line-height: 1.5; color: var(--dsw-alias-state-error-primary); overflow-wrap: anywhere; }
      .dsam-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: auto; padding-top: 2px; }
      .dsam-link { display: inline-flex; align-items: center; gap: 4px; padding: 2px 5px; border: none; border-radius: 5px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer; }
      .dsam-link:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-interactive-bg-hover); }
      .dsam-link.copied { color: var(--dsw-alias-brand-primary); }
      .dsam-code { margin: 0; max-height: 420px; overflow: auto; padding: 12px 14px; border-radius: 9px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font-family: var(--ds-font-family-code); font-size: 12px; line-height: 1.6; white-space: pre; }
      .dsam-plugins { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 8px 10px; border-radius: 9px; background: var(--dsw-alias-bg-layer-2); list-style: none; max-height: 320px; overflow: auto; }
      .dsam-plugin { display: flex; align-items: center; gap: 8px; font-size: 12px; line-height: 20px; }
      .dsam-plugin-module { font-family: var(--ds-font-family-code); overflow-wrap: anywhere; }
      .dsam-plugin-off .dsam-plugin-module { color: var(--dsw-alias-label-secondary); text-decoration: line-through; }
      .dsam-plugin-state { margin-left: auto; font-size: 11px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
      .dsam-dot { width: 6px; height: 6px; flex: none; border-radius: 50%; background: var(--dsw-alias-brand-primary); }
      .dsam-plugin-off .dsam-dot { background: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1)); }
      .dsam-plugin-cond .dsam-dot { background: transparent; border: 1px solid var(--dsw-alias-brand-primary); }
      .dsam-hint { margin: 0; font-size: 12.5px; color: var(--dsw-alias-label-secondary); }
      .dsam-error-line { display: flex; align-items: center; gap: 8px; margin: 0; font-size: 12.5px; color: var(--dsw-alias-state-error-primary); }
      .dsam-note { padding: 11px 14px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); font-size: 13px; line-height: 1.55; }
      .dsam-note-bad { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, var(--dsw-alias-border-l1)); }
      .dsam-alert { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
      .dsam-tip { margin: 2px 0 0; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
      .dsam-mcp-intro { margin: -4px 0 0; font-size: 12.5px; line-height: 1.55; color: var(--dsw-alias-label-secondary); max-width: 720px; }
      .dsam-servers { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
      .dsam-server { display: flex; align-items: center; gap: 10px; padding: 10px 14px; flex-wrap: wrap; min-width: 0; }
      .dsam-server + .dsam-server { border-top: 1px solid var(--dsw-alias-border-l1); }
      .dsam-server-name { font-family: var(--ds-font-family-code); font-size: 12.5px; font-weight: 600; }
      .dsam-server-state { font-size: 12.5px; color: var(--dsw-alias-label-secondary); }
      .dsam-server-error { flex-basis: 100%; margin: 0; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-state-error-primary); overflow-wrap: anywhere; }
      .dsam-server .dsam-btn { margin-left: auto; }
      .dsam-state { width: 8px; height: 8px; flex: none; border-radius: 50%; background: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1)); }
      .dsam-state-ok { background: var(--dsw-alias-state-success-primary, var(--dsw-alias-brand-primary)); }
      .dsam-state-busy { background: transparent; border: 1.5px solid var(--dsw-alias-brand-primary); }
      .dsam-state-bad { background: var(--dsw-alias-state-error-primary); }
      .dsam-own-mcp { display: flex; flex-direction: column; gap: 4px; margin: 0; padding: 8px 10px; border-radius: 9px; background: var(--dsw-alias-bg-layer-2); list-style: none; font-size: 12px; }
      .dsam-own-mcp-title { font-size: 11.5px; font-weight: 600; color: var(--dsw-alias-label-secondary); }
      .dsam-tag-mcp { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }
      .dsam-skeleton { display: flex; flex-direction: column; gap: 10px; }
      .dsam-skel { height: 110px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); animation: dsam-pulse 1.4s ease-in-out infinite; }
      @keyframes dsam-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
      @media (prefers-reduced-motion: reduce) { .dsam-skel { animation: none; } }
      @media (max-width: 680px) {
        .dsam-page { padding: 20px 16px 40px; }
        .dsam-head { flex-direction: column; align-items: stretch; }
        .dsam-tools { width: 100%; }
        .dsam-search { flex: 1; min-width: 0; }
      }
    `

    /** @returns one inline SVG icon at the requested size. */
    function icon(size, children) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
          focusable: 'false',
        },
        children,
      )
    }
    function IconAgent({ size = 18 }) {
      return icon(size, [
        h('rect', { key: 'a', x: 4.5, y: 7.5, width: 15, height: 11, rx: 3.5 }),
        h('path', { key: 'b', d: 'M12 7.5V4.5' }),
        h('circle', { key: 'c', cx: 12, cy: 3.8, r: 0.9 }),
        h('path', { key: 'd', d: 'M9.3 12.2v1.2M14.7 12.2v1.2' }),
        h('path', { key: 'e', d: 'M2.5 12v2.5M21.5 12v2.5' }),
      ])
    }
    function IconSearch({ size = 15 }) {
      return icon(size, [h('circle', { key: 'a', cx: 11, cy: 11, r: 6.5 }), h('path', { key: 'b', d: 'M16 16l4 4' })])
    }
    function IconRefresh({ size = 15 }) {
      return icon(size, [h('path', { key: 'a', d: 'M20 12a8 8 0 1 1-2.3-5.6' }), h('path', { key: 'b', d: 'M20 4v4h-4' })])
    }
    function IconChevron({ size = 13, open = false }) {
      return icon(size, [h('path', { key: 'a', d: open ? 'M6 9l6 6 6-6' : 'M9 6l6 6-6 6' })])
    }

    /** @returns a plain message for any thrown value. */
    function messageOf(error) {
      if (error instanceof Error && error.message.length > 0) return error.message
      return String(error)
    }

    /** GET or POST one JSON route of the host half. */
    async function call(path, body) {
      const response = await fetch(`/agent-manager${path}`, {
        method: body === undefined ? 'GET' : 'POST',
        headers: body === undefined ? REQUEST_HEADERS : { ...REQUEST_HEADERS, 'content-type': 'application/json' },
        cache: 'no-store',
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      })
      const value = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(value?.error || `HTTP ${response.status}`)
      return value
    }

    /** Copy through the clipboard API, with a selection fallback. */
    async function copyText(text) {
      try {
        if (navigator.clipboard !== undefined && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(text)
          return true
        }
      } catch {
        /* fall back to the selection route */
      }
      try {
        const area = document.createElement('textarea')
        area.value = text
        area.setAttribute('readonly', '')
        area.style.position = 'fixed'
        area.style.top = '-1000px'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        const ok = typeof document.execCommand === 'function' && document.execCommand('copy')
        area.remove()
        return ok === true
      } catch {
        return false
      }
    }

    /** Whether a roster row is a shipped preset (shipped presets publish no name). */
    function isBuiltIn(preset) {
      return preset.name === undefined && BUILT_IN_KEYS[preset.id] !== undefined
    }

    /** @returns the display name and description for the active locale. */
    function displayOf(preset, t) {
      const keys = isBuiltIn(preset) ? BUILT_IN_KEYS[preset.id] : undefined
      if (keys !== undefined) return { name: t(keys[0]), description: t(keys[1]) }
      return { name: preset.name ?? preset.id, description: preset.description }
    }

    /** Read the roster; returns the panel state plus a reload action. */
    function useRoster() {
      const [nonce, setNonce] = useState(0)
      const [state, setState] = useState({ phase: 'loading', presets: [], error: '' })
      const reload = useCallback(() => setNonce((value) => value + 1), [])
      useEffect(() => {
        let live = true
        setState((previous) => ({ ...previous, phase: previous.presets.length > 0 ? 'refreshing' : 'loading', error: '' }))
        call('/list')
          .then((body) => {
            if (!live) return
            setState({
              phase: body.available === false ? 'unavailable' : 'ready',
              presets: Array.isArray(body.presets) ? body.presets : [],
              error: '',
            })
          })
          .catch((error) => {
            if (live) setState((previous) => ({ ...previous, phase: 'error', error: messageOf(error) }))
          })
        return () => {
          live = false
        }
      }, [nonce])
      return { ...state, reload }
    }

    /** Read the app-wide MCP servers; reloads whenever `nonce` changes. */
    function useMcp(nonce) {
      const [state, setState] = useState({ phase: 'loading', servers: [], error: '' })
      const [own, setOwn] = useState(0)
      const reload = useCallback(() => setOwn((value) => value + 1), [])
      useEffect(() => {
        let live = true
        call('/mcp')
          .then((body) => {
            if (!live) return
            setState({
              phase: body.available === false ? 'unavailable' : 'ready',
              servers: Array.isArray(body.servers) ? body.servers : [],
              error: '',
            })
          })
          .catch((error) => {
            if (live) setState((previous) => ({ ...previous, phase: 'error', error: messageOf(error) }))
          })
        return () => {
          live = false
        }
      }, [nonce, own])
      return { ...state, reload }
    }

    /** @returns the dot class and the localized label for one server status. */
    function describeState(server, t) {
      switch (server.state) {
        case 'connected':
          return ['dsam-state-ok', t('mcpStateConnected')]
        case 'connecting':
          return ['dsam-state-busy', t('mcpStateConnecting')]
        case 'reconnecting':
          return ['dsam-state-busy', t('mcpStateReconnecting', { n: server.attempt ?? '?', max: server.maxAttempts ?? '?' })]
        case 'waiting-credentials':
          return ['dsam-state-bad', t('mcpStateWaiting')]
        case 'failed':
          return ['dsam-state-bad', server.reason ? `${t('mcpStateFailed')} (${server.reason})` : t('mcpStateFailed')]
        case 'disabled':
          return ['', t('mcpStateDisabled')]
        case 'closed':
          return ['', t('mcpStateClosed')]
        default:
          return ['', t('mcpStateUnknown')]
      }
    }

    /** The app-wide MCP servers, with live status and a restart for stopped ones. */
    function McpSection({ mcp, t, onNotice }) {
      const [restarting, setRestarting] = useState('')
      const restart = useCallback(
        async (name) => {
          setRestarting(name)
          try {
            await call('/mcp/restart', { name })
            mcp.reload()
          } catch (failure) {
            onNotice(messageOf(failure))
          } finally {
            setRestarting('')
          }
        },
        [mcp, onNotice],
      )
      let content
      if (mcp.phase === 'loading') content = h('p', { className: 'dsam-hint' }, t('loading'))
      else if (mcp.phase === 'error') {
        content = h(
          'p',
          { className: 'dsam-error-line', role: 'alert' },
          `${t('mcpReadError')} ${mcp.error}`,
          h('button', { type: 'button', className: 'dsam-link', onClick: mcp.reload }, t('retry')),
        )
      } else if (mcp.phase === 'unavailable') content = h('p', { className: 'dsam-hint' }, t('mcpUnavailable'))
      else if (mcp.servers.length === 0) content = h('p', { className: 'dsam-hint' }, t('mcpEmpty'))
      else {
        content = h(
          'ul',
          { className: 'dsam-servers' },
          ...mcp.servers.map((server) => {
            const [dot, label] = describeState(server, t)
            const canRestart = ['failed', 'reconnecting', 'waiting-credentials', 'closed'].includes(server.state) && server.configured
            return h(
              'li',
              { key: server.name, className: 'dsam-server', 'data-mcp-server': server.name },
              h('span', { className: `dsam-state ${dot}`, 'aria-hidden': 'true' }),
              h('span', { className: 'dsam-server-name' }, server.name),
              h('span', { className: 'dsam-server-state' }, label),
              typeof server.toolCount === 'number'
                ? h('span', { className: 'dsam-tag' }, server.toolCount === 1 ? t('mcpOneTool') : t('mcpTools', { n: server.toolCount }))
                : null,
              server.configured ? null : h('span', { className: 'dsam-tag dsam-tag-broken' }, t('mcpRemoved')),
              canRestart
                ? h(
                    'button',
                    { type: 'button', className: 'dsam-btn dsam-btn-small', disabled: restarting !== '', onClick: () => restart(server.name) },
                    restarting === server.name ? t('mcpRestarting') : t('mcpRestart'),
                  )
                : null,
              server.lastError ? h('p', { className: 'dsam-server-error' }, server.lastError) : null,
            )
          }),
        )
      }
      return h(
        'section',
        { className: 'dsam-group', 'aria-label': t('mcpTitle'), 'data-agent-manager-mcp': true },
        h(
          'div',
          { className: 'dsam-group-head' },
          h('h2', { className: 'dsam-group-title' }, t('mcpTitle')),
          mcp.phase === 'ready' ? h('span', { className: 'dsam-group-count' }, String(mcp.servers.length)) : null,
        ),
        h('p', { className: 'dsam-mcp-intro' }, t('mcpIntro')),
        content,
      )
    }

    /** The plugin rows one agent is composed of. */
    function PluginList({ plugins, t }) {
      return h(
        'ul',
        { className: 'dsam-plugins' },
        ...plugins.map((plugin, index) => {
          const off = plugin.enabled === false
          const conditional = plugin.enabled === 'conditional'
          return h(
            'li',
            {
              key: `${plugin.id ?? 'row'}-${index}`,
              className: `dsam-plugin${off ? ' dsam-plugin-off' : ''}${conditional ? ' dsam-plugin-cond' : ''}`,
              title: plugin.condition ? t('pluginConditionHint', { rule: plugin.condition }) : plugin.id ?? undefined,
            },
            h('span', { className: 'dsam-dot', 'aria-hidden': 'true' }),
            h('span', { className: 'dsam-plugin-module' }, plugin.module),
            plugin.module === '@deepseek-ai/dsh-mcp-client' ? h('span', { className: 'dsam-tag dsam-tag-mcp' }, t('pluginMcp')) : null,
            off || conditional
              ? h('span', { className: 'dsam-plugin-state' }, off ? t('pluginOff') : t('pluginConditional'))
              : null,
          )
        }),
      )
    }

    /** One agent card. */
    function AgentCard({ preset, builtIn, t, saving, onMakeDefault, onNewTask, copied, onCopy }) {
      const [panel, setPanel] = useState(null)
      const [config, setConfig] = useState(null)
      const [configError, setConfigError] = useState('')
      const configId = useId()
      const display = displayOf(preset, t)
      const broken = typeof preset.broken === 'string'
      const plugins = Array.isArray(preset.plugins) ? preset.plugins : null
      const ownMcp = Array.isArray(preset.mcp) ? preset.mcp : []

      useEffect(() => {
        if (panel !== 'config' || config !== null || configError.length > 0) return
        let live = true
        call(`/read?id=${encodeURIComponent(preset.id)}`)
          .then((body) => {
            if (live) setConfig(String(body.content ?? ''))
          })
          .catch((error) => {
            if (live) setConfigError(messageOf(error))
          })
        return () => {
          live = false
        }
      }, [panel, config, configError, preset.id])

      const toggle = (name) => setPanel((current) => (current === name ? null : name))
      const copyKey = `id:${preset.id}`
      return h(
        'li',
        {
          'data-agent-preset-id': preset.id,
          className: [
            'dsam-card',
            preset.isDefault ? 'dsam-card-active' : '',
            broken ? 'dsam-card-broken' : '',
            panel !== null ? 'dsam-card-wide' : '',
          ]
            .filter(Boolean)
            .join(' '),
        },
        h(
          'div',
          { className: 'dsam-card-head' },
          h('span', { className: 'dsam-name' }, display.name),
          preset.isDefault
            ? h('span', { className: 'dsam-tag dsam-tag-default' }, t('inUse'))
            : h('span', { className: 'dsam-tag' }, t(builtIn ? 'builtInGroup' : 'customGroup')),
          broken ? h('span', { className: 'dsam-tag dsam-tag-broken' }, t('brokenBadge')) : null,
          ownMcp.length > 0 ? h('span', { className: 'dsam-tag dsam-tag-mcp' }, t('agentMcp', { n: ownMcp.length })) : null,
          h('code', { className: 'dsam-id', title: preset.id }, preset.id),
        ),
        h('p', { className: 'dsam-desc' }, display.description ?? t('noDescription')),
        ownMcp.length > 0
          ? h(
              'ul',
              { className: 'dsam-own-mcp', 'aria-label': t('agentMcpTitle') },
              h('li', { className: 'dsam-own-mcp-title', key: 'title' }, t('agentMcpTitle')),
              ...ownMcp.map((server, index) =>
                h(
                  'li',
                  { key: `${server.id ?? 'mcp'}-${index}`, className: server.enabled === false ? 'dsam-plugin-off' : '' },
                  h('span', { className: 'dsam-server-name' }, server.serverName ?? server.id ?? t('agentMcpUnnamed')),
                  server.transport ? h('span', { className: 'dsam-server-state' }, ` · ${server.transport}`) : null,
                  server.enabled === false ? h('span', { className: 'dsam-server-state' }, ` · ${t('pluginOff')}`) : null,
                ),
              ),
            )
          : null,
        broken ? h('p', { className: 'dsam-broken-reason', role: 'alert' }, preset.broken) : null,
        h(
          'div',
          { className: 'dsam-actions' },
          preset.isDefault || broken
            ? null
            : h(
                'button',
                {
                  type: 'button',
                  className: 'dsam-btn dsam-btn-small dsam-btn-primary',
                  disabled: saving !== null,
                  onClick: () => onMakeDefault(preset.id),
                },
                saving === preset.id ? t('settingDefault') : t('setDefault'),
              ),
          !broken && typeof onNewTask === 'function'
            ? h('button', { type: 'button', className: 'dsam-btn dsam-btn-small', onClick: () => onNewTask(preset.id) }, t('newTask'))
            : null,
          plugins !== null && plugins.length > 0
            ? h(
                'button',
                { type: 'button', className: 'dsam-link', 'aria-expanded': panel === 'plugins', onClick: () => toggle('plugins') },
                h(IconChevron, { size: 13, open: panel === 'plugins' }),
                panel === 'plugins' ? t('hidePlugins') : t('showPlugins', { n: plugins.length }),
              )
            : null,
          h(
            'button',
            {
              type: 'button',
              className: 'dsam-link',
              'aria-expanded': panel === 'config',
              'aria-controls': configId,
              onClick: () => toggle('config'),
            },
            h(IconChevron, { size: 13, open: panel === 'config' }),
            panel === 'config' ? t('hideConfig') : t('showConfig'),
          ),
          h(
            'button',
            { type: 'button', className: `dsam-link${copied === copyKey ? ' copied' : ''}`, onClick: () => onCopy(copyKey, preset.id) },
            copied === copyKey ? t('copied') : t('copyId'),
          ),
        ),
        panel === 'plugins' && plugins !== null ? h(PluginList, { plugins, t }) : null,
        panel === 'config'
          ? h(
              'div',
              { id: configId },
              configError.length > 0
                ? h(
                    'p',
                    { className: 'dsam-error-line', role: 'alert' },
                    `${t('configFailed')} ${configError}`,
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'dsam-link',
                        onClick: () => {
                          setConfigError('')
                          setConfig(null)
                        },
                      },
                      t('retry'),
                    ),
                  )
                : config === null
                  ? h('p', { className: 'dsam-hint' }, t('configLoading'))
                  : h('pre', { className: 'dsam-code' }, config),
            )
          : null,
      )
    }

    /** The Agents list, shown as the full page, a conversation View, or a right-sidebar page. */
    function makeAgentsPanel(getWorkspace) {
      return function AgentsPanel(props) {
        const t = props.t
        const mode = props.mode ?? 'page'
        const titleId = useId()
        const { phase, presets, error, reload: reloadRoster } = useRoster()
        const [refreshNonce, setRefreshNonce] = useState(0)
        const mcp = useMcp(refreshNonce)
        const reload = useCallback(() => {
          reloadRoster()
          setRefreshNonce((value) => value + 1)
        }, [reloadRoster])
        // A right-sidebar page stays mounted while its column is hidden; reread
        // the roster and MCP servers when it becomes visible again.
        const visible = props.visible !== false
        const wasHidden = useRef(false)
        useEffect(() => {
          if (!visible) {
            wasHidden.current = true
            return
          }
          if (wasHidden.current) {
            wasHidden.current = false
            reload()
          }
        }, [visible, reload])
        const [query, setQuery] = useState('')
        const [notice, setNotice] = useState('')
        const [saving, setSaving] = useState(null)
        const [copied, setCopied] = useState('')
        const workspace = getWorkspace()

        const makeDefault = useCallback(
          async (id) => {
            setSaving(id)
            setNotice('')
            try {
              await call('/default', { id })
              reload()
            } catch (failure) {
              setNotice(messageOf(failure))
            } finally {
              setSaving(null)
            }
          },
          [reload],
        )

        const newTask =
          workspace !== undefined && typeof workspace.startSession === 'function'
            ? (id) => {
                try {
                  workspace.startSession(undefined, { agentPreset: id })
                } catch (failure) {
                  setNotice(messageOf(failure))
                }
              }
            : undefined

        const copy = useCallback(
          async (key, text) => {
            if (!(await copyText(text))) {
              setNotice(t('copyFailed'))
              return
            }
            setCopied(key)
            window.setTimeout(() => setCopied((value) => (value === key ? '' : value)), 1600)
          },
          [t],
        )

        const filtered = useMemo(() => {
          const needle = query.trim().toLowerCase()
          if (needle.length === 0) return presets
          return presets.filter((preset) => {
            const display = displayOf(preset, t)
            return [preset.id, display.name, display.description].some(
              (value) => typeof value === 'string' && value.toLowerCase().includes(needle),
            )
          })
        }, [presets, query, t])

        const body = []
        if (notice.length > 0) {
          body.push(
            h(
              'div',
              { className: 'dsam-note dsam-note-bad dsam-alert', role: 'alert', key: 'notice' },
              h('span', null, notice),
              h('button', { type: 'button', className: 'dsam-link', onClick: () => setNotice('') }, t('dismiss')),
            ),
          )
        }
        if (phase === 'loading') {
          body.push(
            h(
              'div',
              { className: 'dsam-skeleton', key: 'skeleton', 'aria-busy': 'true' },
              h('span', { className: 'dsam-hint' }, t('loading')),
              h('div', { className: 'dsam-skel' }),
              h('div', { className: 'dsam-skel' }),
            ),
          )
        } else if (phase === 'error') {
          body.push(
            h(
              'div',
              { className: 'dsam-note dsam-note-bad dsam-alert', role: 'alert', key: 'error' },
              h('span', null, `${t('readError')} ${error}`),
              h('button', { type: 'button', className: 'dsam-link', onClick: reload }, t('retry')),
            ),
          )
        } else if (phase === 'unavailable') {
          body.push(
            h(
              'div',
              { className: 'dsam-note', key: 'unavailable' },
              h('div', null, t('unavailable')),
              h('p', { className: 'dsam-hint', style: { marginTop: '4px' } }, t('unavailableHint')),
            ),
          )
        } else if (presets.length === 0) {
          body.push(h('p', { className: 'dsam-hint', key: 'empty' }, t('empty')))
        } else if (filtered.length === 0) {
          body.push(
            h(
              'p',
              { className: 'dsam-hint', key: 'nomatch' },
              t('noMatch'),
              ' ',
              h('button', { type: 'button', className: 'dsam-link', onClick: () => setQuery('') }, t('clearFilter')),
            ),
          )
        } else {
          for (const builtIn of [false, true]) {
            const rows = filtered.filter((preset) => isBuiltIn(preset) === builtIn)
            if (rows.length === 0) continue
            const label = t(builtIn ? 'builtInGroup' : 'customGroup')
            body.push(
              h(
                'section',
                { className: 'dsam-group', key: String(builtIn), 'aria-label': label },
                h(
                  'div',
                  { className: 'dsam-group-head' },
                  h('h2', { className: 'dsam-group-title' }, label),
                  h('span', { className: 'dsam-group-count' }, rows.length === 1 ? t('oneAgent') : t('agentsCount', { n: rows.length })),
                ),
                h(
                  'ul',
                  { className: 'dsam-cards' },
                  ...rows.map((preset) =>
                    h(AgentCard, {
                      key: preset.id,
                      preset,
                      builtIn,
                      t,
                      saving,
                      onMakeDefault: makeDefault,
                      onNewTask: newTask,
                      copied,
                      onCopy: copy,
                    }),
                  ),
                ),
              ),
            )
          }
        }

        return h(
          'section',
          {
            className: `dsam-page${mode === 'sidebar' ? ' dsam-page-compact' : ''}${mode === 'view' ? ' dsam-page-view' : ''}`,
            'data-agent-manager-panel': true,
            'data-agent-manager-mode': mode,
            'aria-labelledby': titleId,
            ...(mode === 'view' ? { 'data-conversation-composer-overlay': '' } : {}),
          },
          h('style', null, STYLES),
          h(
            'div',
            { className: 'dsam-inner' },
            h(
              'header',
              { className: 'dsam-head' },
              h(
                'div',
                { className: 'dsam-heading' },
                h('h1', { className: 'dsam-title', id: titleId }, t('title')),
                h('p', { className: 'dsam-intro' }, t('intro')),
              ),
              h(
                'div',
                { className: 'dsam-tools' },
                h(
                  'label',
                  { className: 'dsam-search' },
                  h(IconSearch, { size: 15 }),
                  h('input', {
                    type: 'search',
                    value: query,
                    placeholder: t('searchPlaceholder'),
                    'aria-label': t('search'),
                    onChange: (event) => setQuery(event.target.value),
                    onKeyDown: (event) => {
                      if (event.key === 'Escape') setQuery('')
                    },
                  }),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsam-btn',
                    onClick: reload,
                    disabled: phase === 'loading' || phase === 'refreshing',
                    title: t('refresh'),
                  },
                  h(IconRefresh, { size: 15 }),
                  h('span', null, phase === 'refreshing' ? t('refreshing') : t('refresh')),
                ),
                mode === 'sidebar' && typeof props.onOpenPage === 'function'
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'dsam-btn',
                        title: t('openFullPageTitle'),
                        onClick: () => {
                          const failure = props.onOpenPage()
                          if (typeof failure === 'string' && failure.length > 0) setNotice(failure)
                        },
                      },
                      h('span', null, t('openFullPage')),
                    )
                  : null,
                mode !== 'sidebar' && typeof props.onOpenRightSidebar === 'function'
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'dsam-btn',
                        title: t('openRightSidebarTitle'),
                        onClick: () => {
                          const failure = props.onOpenRightSidebar()
                          if (typeof failure === 'string' && failure.length > 0) setNotice(failure)
                        },
                      },
                      h('span', null, t('openRightSidebar')),
                    )
                  : null,
              ),
            ),
            ...body,
            h(McpSection, { mcp, t, onNotice: setNotice }),
            h('p', { className: 'dsam-tip' }, t('tip')),
          ),
        )
      }
    }

    /** The sidebar glyph; the row supplies the size and inherits the active color. */
    function AgentsIcon({ size }) {
      return h(IconAgent, { size: size ?? 18 })
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'b-dsh-agent-manager: dictionaries')
        const t = ctx.locale.bind(NS)
        // Optional: opens a new task with a chosen agent when the workspace UI is present.
        const getWorkspace = () => ctx.get('uiWorkspace')
        const serviceOf = (name) => {
          try {
            const service = ctx.get(name)
            if (service !== undefined) return service
          } catch {
            /* optional service access */
          }
          try {
            return ctx[name]
          } catch {
            return undefined
          }
        }
        /** Open the Agents page in the right sidebar of the conversation on screen. */
        const openRightSidebar = () => {
          const sidebar = serviceOf('sidebarRight')
          if (sidebar === undefined || typeof sidebar.openTab !== 'function') return t('sidebarUnavailable')
          try {
            sidebar.openTab(RIGHT_KIND)
            return ''
          } catch (failure) {
            if (/no session surface/i.test(messageOf(failure))) return t('sidebarNotReady')
            console.warn('[b-dsh-agent-manager] could not open the Agents page in the right sidebar', failure)
            return t('sidebarOpeningFailed')
          }
        }
        /** Leave the right sidebar page for the full Agents page in the main column. */
        const openAgentsPage = () => {
          const layout = serviceOf('layout')
          if (layout === undefined || typeof layout.selectPanel !== 'function') return t('openPageFailed')
          try {
            layout.selectPanel(PANEL_ID)
            return ''
          } catch (failure) {
            console.warn('[b-dsh-agent-manager] could not open the full Agents page', failure)
            return t('openPageFailed')
          }
        }
        const AgentsPanel = makeAgentsPanel(getWorkspace)
        const AgentsView = (props) => h(AgentsPanel, { ...props, mode: 'view', onOpenRightSidebar: openRightSidebar })
        const AgentsSidebar = (props) => {
          const info = typeof props.useTabInfo === 'function' ? props.useTabInfo() : undefined
          return h(AgentsPanel, {
            ...props,
            mode: 'sidebar',
            visible: info?.tab?.visible !== false,
            onOpenPage: openAgentsPage,
          })
        }
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: PANEL_ID, locale: NS }, AgentsPanel))
        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            { name: 'sidebar.panellist', id: PANEL_ID, order: 11, label: () => t('panel'), locale: NS },
            AgentsIcon,
          ),
        )
        // The Agents list as a tab in the conversation's View bar at the top of the session area.
        ctx.slots.inject('conversation.view', () =>
          ctx.slots.register(
            { name: 'conversation.view', id: PANEL_ID, order: 40, locale: NS, label: () => t('panel') },
            AgentsView,
          ),
        )
        // The Agents list as a page in the right sidebar.
        try {
          ctx.inject(['sidebarRightTabs'], (scope) => {
            try {
              const tabs = scope.sidebarRightTabs
              if (tabs === undefined || typeof tabs.register !== 'function') return
              scope.effect(
                () =>
                  tabs.register({
                    id: RIGHT_TAB_ID,
                    kind: RIGHT_KIND,
                    priority: 'extension',
                    title: () => t('panel'),
                    guide: [
                      {
                        id: 'agents',
                        order: 36,
                        title: () => t('panel'),
                        description: () => t('rightSidebarGuide'),
                        icon: AgentsIcon,
                      },
                    ],
                  }),
                'b-dsh-agent-manager: right sidebar page',
              )
              scope.slots.inject('sidebar.right.pane.tab', () =>
                scope.slots.register(
                  { name: 'sidebar.right.pane.tab', key: RIGHT_TAB_ID, locale: NS },
                  AgentsSidebar,
                ),
              )
            } catch (failure) {
              console.warn('[b-dsh-agent-manager] the right sidebar page could not be registered', failure)
            }
          })
        } catch (failure) {
          console.warn('[b-dsh-agent-manager] the right sidebar seat is unavailable', failure)
        }
      },
    }
  },
})
