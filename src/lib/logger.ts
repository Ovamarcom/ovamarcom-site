/**
 * Minimal structured logger — server-side only.
 *
 * Doctrine: logs are signals, not narrative. Each line is one JSON object
 * with `t` (ISO timestamp), `level`, `event`, and arbitrary context. No
 * multi-line stack-traces inside fields; pass the error and we'll flatten.
 *
 * In dev: pretty-printed for the eyeballs. In prod: NDJSON for log drains.
 */

type Level = 'debug' | 'info' | 'warn' | 'error'

interface Fields {
  [key: string]: unknown
}

const isProd = process.env.NODE_ENV === 'production'

function format(level: Level, event: string, fields: Fields, err?: unknown): string {
  const base: Fields = {
    t: new Date().toISOString(),
    level,
    event,
    ...fields,
  }
  if (err instanceof Error) {
    base.err_name = err.name
    base.err_message = err.message
    if (!isProd && err.stack) base.err_stack = err.stack.split('\n').slice(0, 6).join('\n')
  } else if (err !== undefined) {
    base.err = String(err)
  }
  return JSON.stringify(base)
}

function emit(level: Level, event: string, fields: Fields = {}, err?: unknown): void {
  const line = format(level, event, fields, err)
  if (level === 'error' || level === 'warn') {
    // eslint-disable-next-line no-console
    console.error(line)
  } else {
    // eslint-disable-next-line no-console
    console.log(line)
  }
}

export const logger = {
  debug: (event: string, fields?: Fields) => emit('debug', event, fields),
  info: (event: string, fields?: Fields) => emit('info', event, fields),
  warn: (event: string, fields?: Fields, err?: unknown) => emit('warn', event, fields, err),
  error: (event: string, fields?: Fields, err?: unknown) => emit('error', event, fields, err),
}
