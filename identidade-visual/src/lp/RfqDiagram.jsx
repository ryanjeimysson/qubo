import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBuildingColumns, faCheck, faUserTie, faXmark } from '@fortawesome/free-solid-svg-icons'

/**
 * Diagrama explicativo do RFQ em 3 fases:
 * 0 = investidor pede cotação, 1 = bancos têm segundos, 2 = só um fecha.
 * Avança sozinho; clicar numa etapa fixa nela por alguns segundos.
 */
const ETAPAS = [
  { n: '01', t: 'O investidor pede cotação', d: 'Ele quer vender um título e manda o pedido para vários bancos ao mesmo tempo.' },
  { n: '02', t: 'Cada banco tem segundos', d: 'Cada banco decide o preço na hora, sem saber o que os outros vão oferecer.' },
  { n: '03', t: 'Só um fecha', d: 'O investidor escolhe uma oferta. Para os outros bancos, o trabalho foi perdido.' },
]

const BANCOS = ['Banco A', 'Banco B', 'Seu banco', 'Banco D', 'Banco E']
const SEU = 2
const VENCEDORES = [1, 2, 3, 0, 4]
const DURACAO = 3200
const INV = { x: 14, y: 50 }
const bancoPos = (i) => ({ x: 70, y: 10 + i * 20 })

export default function RfqDiagram() {
  const [{ fase, ciclo }, setEstado] = useState({ fase: 0, ciclo: 0 })
  const pausaAte = useRef(0)

  useEffect(() => {
    const id = setInterval(() => {
      if (Date.now() < pausaAte.current) return
      setEstado((s) => (s.fase === 2 ? { fase: 0, ciclo: s.ciclo + 1 } : { ...s, fase: s.fase + 1 }))
    }, DURACAO)
    return () => clearInterval(id)
  }, [])

  const escolher = (i) => {
    pausaAte.current = Date.now() + 8000
    setEstado((s) => ({ ...s, fase: i }))
  }

  const vencedor = VENCEDORES[ciclo % VENCEDORES.length]
  const legenda = [
    'O pedido sai para cinco bancos ao mesmo tempo.',
    'Todos cotam contra o relógio, sem ver a oferta dos outros.',
    vencedor === SEU
      ? 'Desta vez o seu banco fechou. Mas, antes de cotar, qual era a chance?'
      : `${BANCOS[vencedor]} fechou. O seu banco gastou tempo e capital e não levou.`,
  ][fase]

  return (
    <div className="rfq">
      <ol className="rfq-etapas">
        {ETAPAS.map((e, i) => (
          <li key={e.n}>
            <button
              type="button"
              className={`rfq-etapa ${fase === i ? 'is-ativa' : ''}`}
              aria-pressed={fase === i}
              onClick={() => escolher(i)}
            >
              <span className="lp-num">{e.n}</span>
              <span className="rfq-etapa-t">{e.t}</span>
              <span className="rfq-etapa-d">{e.d}</span>
              {fase === i && <span key={`${ciclo}-${i}`} className="rfq-etapa-barra" />}
            </button>
          </li>
        ))}
      </ol>

      <figure className={`rfq-palco fase-${fase}`} aria-label={`Etapa ${fase + 1}: ${ETAPAS[fase].t}. ${legenda}`}>
        <div className="rfq-cena">
          <svg className="rfq-linhas" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {BANCOS.map((b, i) => {
              const p = bancoPos(i)
              const ganhou = fase === 2 && i === vencedor
              const perdeu = fase === 2 && i !== vencedor
              return (
                <line
                  key={b}
                  x1={INV.x}
                  y1={INV.y}
                  x2={p.x}
                  y2={p.y}
                  vectorEffect="non-scaling-stroke"
                  className={`rfq-linha ${ganhou ? 'is-ganhou' : ''} ${perdeu ? 'is-perdeu' : ''}`}
                />
              )
            })}
            {fase === 0 &&
              BANCOS.map((b, i) => {
                const p = bancoPos(i)
                return (
                  <circle key={`${b}-${ciclo}`} r="0.9" className="rfq-pulso">
                    <animate attributeName="cx" from={INV.x} to={p.x} dur="1.4s" begin={`${i * 0.12}s`} repeatCount="indefinite" />
                    <animate attributeName="cy" from={INV.y} to={p.y} dur="1.4s" begin={`${i * 0.12}s`} repeatCount="indefinite" />
                  </circle>
                )
              })}
          </svg>

          <div className="rfq-no rfq-investidor" style={{ left: `${INV.x}%`, top: `${INV.y}%` }}>
            <span className="rfq-investidor-dot">
              <FontAwesomeIcon icon={faUserTie} />
            </span>
            <span className="rfq-no-label">Investidor</span>
            <span className="rfq-no-sub">quer vender um título</span>
          </div>

          {BANCOS.map((b, i) => {
            const p = bancoPos(i)
            const ganhou = fase === 2 && i === vencedor
            const perdeu = fase === 2 && i !== vencedor
            const status = fase === 0 ? 'recebeu o pedido' : fase === 1 ? 'cotando…' : ganhou ? 'fechou' : 'não fechou'
            return (
              <div
                key={b}
                className={`rfq-no rfq-banco ${i === SEU ? 'is-seu' : ''} ${ganhou ? 'is-ganhou' : ''} ${perdeu ? 'is-perdeu' : ''}`}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                <span className="rfq-banco-dot">
                  <FontAwesomeIcon icon={faBuildingColumns} />
                  {ganhou && (
                    <span className="rfq-badge rfq-badge-ok">
                      <FontAwesomeIcon icon={faCheck} />
                    </span>
                  )}
                  {perdeu && (
                    <span className="rfq-badge">
                      <FontAwesomeIcon icon={faXmark} />
                    </span>
                  )}
                </span>
                <span className="rfq-banco-txt">
                  <span className="rfq-no-label">{b}</span>
                  <span className="rfq-no-sub">{status}</span>
                  {fase === 1 && <span key={`t-${ciclo}`} className="rfq-timer" />}
                </span>
              </div>
            )
          })}
        </div>
        <figcaption className="rfq-legenda" aria-live="polite">
          {legenda}
        </figcaption>
      </figure>
    </div>
  )
}
