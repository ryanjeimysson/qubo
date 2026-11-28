import { useEffect, useRef } from 'react'

/**
 * Campo de pontos: cada ponto é um "qubit".
 * O tamanho de cada ponto = probabilidade de medição naquele lugar.
 *
 * pattern: 'interferencia' | 'onda' | 'nuvem'
 * fade (onde os pontos são mais fortes): 'direita' | 'esquerda' | 'topo' | 'base' | 'nenhum'
 */
function campo(pattern, x, y, t, aspect) {
  if (pattern === 'onda') {
    return 0.5 + 0.5 * Math.sin((x * 0.8 + y * 0.6) * 9 - t * 0.9)
  }
  if (pattern === 'nuvem') {
    const X = x * aspect
    const g = (cx, cy, s) => Math.exp(-((X - cx * aspect) ** 2 + (y - cy) ** 2) / s)
    return Math.min(
      1,
      g(0.3 + 0.1 * Math.sin(t * 0.4), 0.3, 0.06) +
        g(0.75 + 0.08 * Math.cos(t * 0.3), 0.65 + 0.1 * Math.sin(t * 0.5), 0.09) +
        0.8 * g(0.5, 0.9 + 0.05 * Math.sin(t * 0.7), 0.04),
    )
  }
  // interferência de duas fontes de onda
  const X = x * aspect
  const d1 = Math.hypot(X - 0.2 * aspect, y - 0.15)
  const d2 = Math.hypot(X - 0.85 * aspect, y - 0.85)
  return 0.5 + 0.25 * (Math.cos(d1 * 14 - t * 1.2) + Math.cos(d2 * 14 - t * 1.2))
}

function envelope(fade, x, y) {
  let e = 1
  if (fade === 'direita') e = x
  else if (fade === 'esquerda') e = 1 - x
  else if (fade === 'topo') e = 1 - y
  else if (fade === 'base') e = y
  return e * e * (3 - 2 * e)
}

export default function DotField({
  cell = 20,
  color = '#3B8EEA',
  pattern = 'interferencia',
  fade = 'direita',
  animate = true,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let t0 = performance.now()
    let w = 0
    let h = 0
    // o canvas não entende var(--x): resolve a variável CSS para a cor real
    const m = /^var\((--[^)]+)\)$/.exec(color.trim())
    const fill = m ? getComputedStyle(canvas).getPropertyValue(m[1]).trim() || '#3B8EEA' : color

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (t) => {
      const cols = Math.ceil(w / cell)
      const rows = Math.ceil(h / cell)
      const aspect = cols / rows
      const minD = Math.max(1.2, cell * 0.08)
      const maxD = cell * 0.62
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = fill
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = (c + 0.5) / cols
          const y = (r + 0.5) / rows
          const v = Math.max(0, Math.min(1, campo(pattern, x, y, t, aspect)))
          const s = v ** 1.6 * (0.12 + 0.88 * envelope(fade, x, y))
          const d = minD + s * (maxD - minD)
          ctx.globalAlpha = 0.22 + 0.78 * s
          ctx.beginPath()
          ctx.arc((c + 0.5) * cell, (r + 0.5) * cell, d / 2, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    }

    // só anima quando está na tela, a aba está visível e a seção não está coberta;
    // e a ~30 fps, que basta para o movimento lento dos pontos
    let visivel = true
    let ultimo = 0
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (!visivel || document.hidden || now - ultimo < 33) return
      if (canvas.closest('.is-coberta')) return
      ultimo = now
      draw((now - t0) / 1000)
    }
    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting
    })
    io.observe(canvas)

    const ro = new ResizeObserver(() => {
      resize()
      draw((performance.now() - t0) / 1000)
    })
    ro.observe(canvas)
    resize()

    if (animate && !reduce) raf = requestAnimationFrame(loop)
    else draw(0)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [cell, color, pattern, fade, animate])

  return <canvas ref={ref} aria-hidden="true" style={{ width: '100%', height: '100%', display: 'block' }} />
}
