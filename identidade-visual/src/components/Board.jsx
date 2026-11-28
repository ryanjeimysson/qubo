import { useEffect, useRef, useState } from 'react'

/** Prancha de tamanho fixo (w×h) escalada para caber na largura disponível. */
export default function Board({ w, h, maxWidth, children }) {
  const ref = useRef(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = ref.current
    const ro = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / w)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])

  return (
    <div ref={ref} className="board-frame" style={{ height: h * scale, maxWidth }}>
      <div className="board" style={{ width: w, height: h, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}
