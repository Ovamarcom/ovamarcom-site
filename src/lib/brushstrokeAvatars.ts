/**
 * Unique brushstroke SVG path data for each team member.
 * viewBox="0 0 160 100" — fills ~70% of the card's visual area.
 *
 * Distinct personalities:
 *  Mr. Ghali      — Bold, single dominating sweep. CEO confidence.
 *  Abdenour       — Two close parallel strokes. Organised, methodical VP.
 *  Sayed          — Angular precision strokes. CTO technical exactness.
 *  Med Amine      — Fast diagonal, energetic. Engineering momentum.
 *  Rama           — Flowing calligraphic wave. Content grace.
 */

export interface BrushstrokeDef {
  paths: Array<{
    d: string
    strokeWidth: number
    opacity: number
  }>
}

export const BRUSHSTROKE_DEFS: Record<string, BrushstrokeDef> = {
  'Mr. Ghali': {
    paths: [
      {
        d: 'M 8 62 C 40 20, 90 10, 152 48',
        strokeWidth: 14,
        opacity: 1,
      },
    ],
  },

  Abdenour: {
    paths: [
      {
        d: 'M 8 45 C 50 30, 110 28, 152 40',
        strokeWidth: 6,
        opacity: 0.9,
      },
      {
        d: 'M 14 62 C 55 52, 112 50, 150 58',
        strokeWidth: 5,
        opacity: 0.65,
      },
    ],
  },

  Sayed: {
    paths: [
      {
        d: 'M 8 72 L 55 28 L 95 60 L 152 18',
        strokeWidth: 7,
        opacity: 1,
      },
      {
        d: 'M 60 28 L 60 72',
        strokeWidth: 4,
        opacity: 0.4,
      },
    ],
  },

  'Med Amine Brighal': {
    paths: [
      {
        d: 'M 6 70 C 30 55, 58 20, 90 35 C 115 48, 128 68, 154 30',
        strokeWidth: 8,
        opacity: 1,
      },
    ],
  },

  Rama: {
    paths: [
      {
        d: 'M 6 55 C 28 30, 52 80, 80 45 C 108 18, 132 72, 154 42',
        strokeWidth: 6,
        opacity: 1,
      },
      {
        d: 'M 6 68 C 30 58, 60 72, 90 60',
        strokeWidth: 3,
        opacity: 0.35,
      },
    ],
  },
}

export const FALLBACK_BRUSHSTROKE: BrushstrokeDef = BRUSHSTROKE_DEFS['Rama']!
