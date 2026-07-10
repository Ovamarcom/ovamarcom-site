/**
 * Compatibility shim — kept so existing import paths don't break.
 * The real implementation lives in `@/components/cursor/FlameCursor`.
 *
 * Migration: change `import { CustomCursor } from '@/components/CustomCursor'`
 * to `import { FlameCursor } from '@/components/cursor/FlameCursor'`.
 */
export { FlameCursor as CustomCursor } from './cursor/FlameCursor'
