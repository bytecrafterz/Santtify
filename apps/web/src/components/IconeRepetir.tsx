/**
 * As duas setas em volta, com o 1 no meio: repetir ESTA música (02/12).
 * O 1 distingue-o de "repetir a lista", que é outra coisa e não existe aqui.
 */
export function IconeRepetir({ tamanho = 18 }: { tamanho?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={tamanho} height={tamanho} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 2l4 4-4 4" />
        <path d="M3 11V9a3 3 0 0 1 3-3h15" />
        <path d="M7 22l-4-4 4-4" />
        <path d="M21 13v2a3 3 0 0 1-3 3H3" />
      </g>
      <text x="12" y="14.6" fontSize="7.5" fontWeight="800" textAnchor="middle" fill="currentColor">
        1
      </text>
    </svg>
  )
}
