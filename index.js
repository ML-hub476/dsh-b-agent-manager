/**
 * B-dsh Agent Manager — host half.
 *
 * The browser panel asks these routes for the agent roster the running Harness
 * declares: every preset, which one new tasks use by default, each preset's
 * plugin rows, and its declared YAML. The default is written to the same
 * settings field the built-in Settings → Agent presets page writes.
 *
 * Routes:
 *   GET  /agent-manager/list            roster + default + plugin rows per preset
 *   GET  /agent-manager/read?id=…       one preset's declared YAML
 *   POST /agent-manager/default {id}    make one preset the new-task default
 *
 * Every response is JSON. The custom request header keeps ordinary web pages
 * (which cannot set one without a CORS preflight) from reading this data.
 */

const ROUTE_PREFIX = '/agent-manager'
const REQUEST_HEADER = 'x-dsh-agent-manager'
const PACKAGE_NAME = '@ml-hub476/b-dsh-agent-manager'
/** The settings namespace and field the registry reads at session creation. */
const SETTINGS_NS = 'agent-preset-registry'
const DEFAULT_FIELD = 'selectedDefault'
const MAX_REQUEST_BYTES = 64 * 1024
const ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/

/** A failure with an HTTP status the browser can act on. */
class RouteError extends Error {
  constructor(status, message) {
    super(message)
    this.name = 'RouteError'
    this.status = status
  }
}

/**
 * Register the routes on the Web server that already serves the GUI.
 * @param ctx - the host plugin context.
 */
export function apply(ctx) {
  // A linked plugin can change without the development bundle watcher. Publish
  // the current client artifact on activation so an open page picks up edits.
  const modules = ctx.get('clientModules')
  if (modules !== undefined && typeof modules.rebuilt === 'function') {
    try {
      modules.rebuilt(PACKAGE_NAME)
    } catch {
      /* the Web composition may not serve this package yet */
    }
  }
  ctx.inject(['webServer'], (scope) => {
    const server = scope.get('webServer')
    if (server === undefined) return
    scope.effect(
      () => server.register({ kind: 'prefix', path: ROUTE_PREFIX, handler: (request, response) => handle(ctx, request, response) }),
      'b-dsh-agent-manager: endpoints',
    )
  })
}

/**
 * Dispatch one request below `/agent-manager`.
 * @param ctx - host context used to reach the preset services.
 * @param request - the incoming HTTP request.
 * @param response - the response to fill.
 */
async function handle(ctx, request, response) {
  if (request.headers[REQUEST_HEADER] !== '1') {
    return sendJson(response, 403, { error: 'This endpoint only answers the Agent manager.' })
  }
  const url = new URL(request.url ?? '/', 'http://127.0.0.1')
  const route = url.pathname.slice(ROUTE_PREFIX.length) || '/'
  const method = request.method ?? 'GET'
  try {
    if (method === 'GET' && route === '/list') return sendJson(response, 200, await roster(ctx))
    if (method === 'GET' && route === '/read') {
      return sendJson(response, 200, await readPreset(ctx, readId(url.searchParams.get('id'))))
    }
    if (method === 'POST' && route === '/default') {
      const body = await readJsonBody(request)
      return sendJson(response, 200, await makeDefault(ctx, readId(body?.id)))
    }
    return sendJson(response, 404, { error: `Unknown path ${method} ${route}` })
  } catch (error) {
    const status = error instanceof RouteError ? error.status : 400
    return sendJson(response, status, { error: messageOf(error) })
  }
}

/** @returns the preset registry, or throws a 503 the panel can explain. */
function presetsService(ctx) {
  const presets = ctx.get('agentPresets')
  if (presets === undefined) throw new RouteError(503, 'The agent preset registry is not running in this app.')
  return presets
}

/**
 * Build the roster the panel renders: one row per declared preset, with the
 * default flag, any load failure, and the plugin rows its composition names.
 * @param ctx - host context.
 * @returns the wire payload.
 */
async function roster(ctx) {
  const presets = ctx.get('agentPresets')
  if (presets === undefined) return { available: false, presets: [] }
  let rows = []
  if (typeof presets.remoteExportList === 'function') {
    const value = await presets.remoteExportList()
    rows = Array.isArray(value?.presets) ? value.presets : []
  } else if (typeof presets.list === 'function') {
    rows = (await presets.list()).map((preset) => ({
      id: preset.id,
      name: preset.name,
      description: preset.description,
      broken: preset.broken,
      isDefault: false,
    }))
  }
  // Plugin rows are extra detail: a failure here must not hide the roster.
  const compositions = new Map()
  if (typeof presets.compositionInventory === 'function') {
    try {
      for (const entry of await presets.compositionInventory()) compositions.set(entry.id, entry)
    } catch {
      /* the roster still renders without plugin rows */
    }
  }
  return {
    available: true,
    presets: rows.map((row) => {
      const composition = compositions.get(row.id)
      return {
        id: row.id,
        isDefault: row.isDefault === true,
        ...(typeof row.name === 'string' ? { name: row.name } : {}),
        ...(typeof row.description === 'string' ? { description: row.description } : {}),
        ...(typeof row.broken === 'string' ? { broken: row.broken } : {}),
        plugins: Array.isArray(composition?.rows)
          ? composition.rows.map((plugin) => ({
              id: plugin.entryId ?? null,
              module: plugin.moduleName,
              enabled: plugin.enabled,
              ...(typeof plugin.condition === 'string' ? { condition: plugin.condition } : {}),
            }))
          : null,
      }
    }),
  }
}

/**
 * Read one preset's declared composition as YAML.
 * @param ctx - host context.
 * @param id - the preset id.
 * @returns id, display name, and the YAML text.
 */
async function readPreset(ctx, id) {
  const presets = presetsService(ctx)
  if (typeof presets.readDocument !== 'function') throw new RouteError(501, 'This version cannot read a preset declaration.')
  const document = await presets.readDocument(id)
  return {
    id,
    name: typeof document?.name === 'string' ? document.name : null,
    content: String(document?.content ?? ''),
  }
}

/**
 * Make one preset the default for tasks created later.
 * @param ctx - host context.
 * @param id - the preset id.
 * @returns ok once the setting landed.
 */
async function makeDefault(ctx, id) {
  const known = await roster(ctx)
  const row = known.presets.find((preset) => preset.id === id)
  if (row === undefined) throw new RouteError(404, `No agent preset is called "${id}".`)
  if (row.broken !== undefined) throw new RouteError(409, `"${id}" failed to load, so it cannot be the default.`)
  const settings = ctx.get('settings')
  if (settings === undefined || typeof settings.update !== 'function') {
    throw new RouteError(503, 'The settings service is not running in this app.')
  }
  await settings.update(SETTINGS_NS, { [DEFAULT_FIELD]: id })
  return { ok: true, id }
}

/** @returns a preset id that is safe to pass on, or throws a 400. */
function readId(value) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new RouteError(400, 'invalid preset id')
  return value
}

/** Read a small JSON request body. */
async function readJsonBody(request) {
  const chunks = []
  let bytes = 0
  for await (const chunk of request) {
    bytes += chunk.length
    if (bytes > MAX_REQUEST_BYTES) throw new RouteError(413, 'request body is too large')
    chunks.push(chunk)
  }
  if (chunks.length === 0) return {}
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw new RouteError(400, 'request body is not valid JSON')
  }
}

/** Write one JSON response. */
function sendJson(response, status, value) {
  const body = JSON.stringify(value)
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  })
  response.end(body)
}

/** @returns a readable message for any thrown value. */
function messageOf(error) {
  if (error instanceof Error && error.message.length > 0) return error.message
  return String(error)
}
