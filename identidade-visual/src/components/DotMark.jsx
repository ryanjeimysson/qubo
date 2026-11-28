/** Marcas de 5×5 pontos usadas nos nomes e no post. */
const formas = {
  qubo: (r, c) => {
    const d = Math.hypot(r - 2, c - 2)
    return d > 2.3 ? 0 : Math.max(0, 1 - Math.abs(d - 1.4) / 1.4)
  },
  amplitude: (r, c) => {
    const h = 2.5 + 2 * Math.sin(c * 1.25 + 0.4)
    return 4 - r < h ? 0.35 + 0.65 * ((4 - r) / 4) * 1.4 : 0
  },
  ket: (r, c) => (c === 0 ? 0.9 : 4 - Math.abs(r - 2) === c ? 1 : 0),
}

export default function DotMark({ forma = 'qubo', color = '#F2F0EB', cell = 12 }) {
  const fn = formas[forma]
  const dots = []
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const s = Math.max(0, Math.min(1, fn(r, c)))
      dots.push(
        <circle
          key={`${r}-${c}`}
          cx={(c + 0.5) * cell}
          cy={(r + 0.5) * cell}
          r={(1.5 + s * cell * 0.78) / 2}
          fill={color}
          opacity={0.25 + 0.75 * s}
        />,
      )
    }
  }
  return (
    <svg width={cell * 5} height={cell * 5} viewBox={`0 0 ${cell * 5} ${cell * 5}`} aria-hidden="true">
      {dots}
    </svg>
  )
}
