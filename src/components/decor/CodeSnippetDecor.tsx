type Props = {
  variant: 'solidity' | 'typescript' | 'react'
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}

const SNIPPETS = {
  solidity: `function ship() external {\n  emit Launched();\n}`,
  typescript: `type Stack = "Web3"\n  | "SaaS" | "IT";`,
  react: `<Build>\n  {scale && <Live />}\n</Build>`,
}

const POSITION_CLASSES = {
  'top-left': 'top-8 left-8',
  'top-right': 'top-8 right-8',
  'bottom-left': 'bottom-8 left-8',
  'bottom-right': 'bottom-8 right-8',
} as const

export function CodeSnippetDecor({ variant, position }: Props) {
  return (
    <pre
      aria-hidden="true"
      className={`pointer-events-none absolute hidden select-none font-mono lg:block ${POSITION_CLASSES[position]}`}
      style={{
        fontSize: 'var(--decor-font-size)',
        color: `rgba(var(--vermilion-rgb), var(--decor-opacity))`,
        lineHeight: 1.6,
      }}
    >
      {SNIPPETS[variant]}
    </pre>
  )
}
