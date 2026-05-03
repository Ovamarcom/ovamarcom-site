export type Client = {
  name: string
  logoSvg?: string // Inline SVG markup
  logoSrc?: string // Path to SVG/PNG in /public/logos
  url?: string
}

// TODO: REPLACE WITH SVG LOGOS when provided
export const clients: Client[] = [
  { name: 'LBANK' },
  { name: 'Solidproof' },
  { name: 'BTTC' },
  { name: 'Palm Pay' },
  { name: 'Trust AI' },
  { name: 'DTC Group' },
  { name: 'Cadillacs' },
  { name: 'Crystal Case' },
  { name: 'WTE' },
  { name: 'UMMA Life' },
  { name: 'Branaverse' },
  { name: 'Meta3' },
]
