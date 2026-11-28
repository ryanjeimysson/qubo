import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCheck,
  faLaptopCode,
  faMicrochip,
  faShieldHalved,
  faTriangleExclamation,
  faWaveSquare,
} from '@fortawesome/free-solid-svg-icons'

/**
 * Seção "Ruído": um mini laboratório com o resultado real do nosso teste no Qiskit
 * (estado GHZ de 3 qubits, 2.000 medições) — ideal vs. imitando o IBM Brisbane —
 * e três cards com diagramas animados de como se lida com ruído.
 */
const ESTADOS = ['000', '001', '010', '011', '100', '101', '110', '111']
const CORRETOS = new Set(['000', '111'])
const SHOTS = 2000
const DADOS = {
  ideal: { '000': 962, '111': 1038 },
  ruido: { '000': 904, '001': 11, '010': 12, '011': 15, '100': 19, '101': 16, '110': 10, '111': 1013 },
}
const MAX = 1038

const erroPct = (k) =>
  ((Object.entries(DADOS[k]).reduce((s, [e, n]) => s + (CORRETOS.has(e) ? 0 : n), 0) / SHOTS) * 100)
    .toFixed(1)
    .replace('.', ',')

function Histograma() {
  const [modo, setModo] = useState('ideal')
  const pausaAte = useRef(0)

  useEffect(() => {
    const id = setInterval(() => {
      if (Date.now() < pausaAte.current) return
      setModo((m) => (m === 'ideal' ? 'ruido' : 'ideal'))
    }, 3600)
    return () => clearInterval(id)
  }, [])

  const escolher = (m) => {
    pausaAte.current = Date.now() + 10000
    setModo(m)
  }

  const dados = DADOS[modo]
  return (
    <div className={`nl-lab modo-${modo}`}>
      <div className="nl-lab-head">
        <div>
          <p className="nl-lab-kicker">Nosso teste no Qiskit</p>
          <p className="nl-lab-title">3 qubits emaranhados, 2.000 medições. O certo é sair só 000 ou 111.</p>
        </div>
        <div className="nl-toggle" role="group" aria-label="Tipo de simulação">
          <button type="button" aria-pressed={modo === 'ideal'} onClick={() => escolher('ideal')}>
            Ideal
          </button>
          <button type="button" aria-pressed={modo === 'ruido'} onClick={() => escolher('ruido')}>
            Com ruído real
          </button>
        </div>
      </div>

      <div
        className="nl-hist"
        role="img"
        aria-label={`Histograma ${modo === 'ideal' ? 'ideal' : 'com ruído'}: ${erroPct(modo)}% de resultados errados`}
      >
        {ESTADOS.map((e) => {
          const n = dados[e] || 0
          const certo = CORRETOS.has(e)
          return (
            <div key={e} className={`nl-col ${certo ? 'is-certo' : 'is-erro'}`}>
              <span className="nl-n">{n > 0 ? n : ''}</span>
              <div className="nl-bar-wrap">
                <div className="nl-bar" style={{ height: `${Math.max(n ? 3 : 0, (n / MAX) * 100)}%` }} />
              </div>
              <span className="nl-e">{e}</span>
            </div>
          )
        })}
      </div>

      <div className="nl-lab-foot">
        <span className="nl-legend">
          <i className="nl-sw nl-sw-certo" /> resultado certo
        </span>
        <span className="nl-legend">
          <i className="nl-sw nl-sw-erro" /> erro causado pelo ruído
        </span>
        <span className="nl-erro">
          resultados errados: <strong>{erroPct(modo)}%</strong>
        </span>
      </div>
      <p className="nl-fonte">Simulação local com Qiskit Aer. "Com ruído real" usa o perfil de erros do processador IBM Brisbane.</p>
    </div>
  )
}

/* ---------- mini diagramas (cada um num loop de 4s) ---------- */

function VisQEC() {
  return (
    <div className="nl-vis nl-qec" aria-hidden="true">
      <div className="nl-qec-grid">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className={i === 4 ? 'is-falha' : 'is-vizinho'} style={{ '--i': i }} />
        ))}
        <span className="nl-qec-scan" />
      </div>
      <span className="nl-qec-link">
        <span />
      </span>
      <span className="nl-qec-logico">
        <FontAwesomeIcon icon={faShieldHalved} />
      </span>
      <span className="nl-vis-status">
        <span className="nl-st nl-st-1">tudo estável</span>
        <span className="nl-st nl-st-2">
          <FontAwesomeIcon icon={faTriangleExclamation} /> erro detectado
        </span>
        <span className="nl-st nl-st-3">
          <FontAwesomeIcon icon={faCheck} /> corrigido
        </span>
      </span>
    </div>
  )
}

// mesma onda nos dois caminhos; o ruidoso ganha "tremidas" determinísticas
const ONDA = (x) => 22 + 12 * Math.sin((x / 140) * Math.PI * 3)
const PTS = Array.from({ length: 36 }, (_, k) => (k * 140) / 35)
const TREMIDA = [0, 6, -5, 8, -7, 4, -8, 7, -3, 6, -6, 9, -4, 5, -8, 3, 7, -6, 8, -5, 4, -7, 6, -3, 8, -6, 5, -8, 3, 7, -5, 6, -7, 4, -4, 0]
const LIMPO = PTS.map((x, k) => `${k ? 'L' : 'M'}${x.toFixed(1)},${ONDA(x).toFixed(1)}`).join(' ')
const RUIDOSO = PTS.map((x, k) => `${k ? 'L' : 'M'}${x.toFixed(1)},${(ONDA(x) + TREMIDA[k]).toFixed(1)}`).join(' ')

function VisQEM() {
  return (
    <div className="nl-vis nl-qem" aria-hidden="true">
      <div className="nl-qem-area">
        <div className="nl-qem-camada nl-qem-ruido">
          <svg viewBox="0 0 140 44" preserveAspectRatio="none">
            <path d={RUIDOSO} />
          </svg>
        </div>
        <div className="nl-qem-camada nl-qem-limpo">
          <svg viewBox="0 0 140 44" preserveAspectRatio="none">
            <path d={LIMPO} />
          </svg>
        </div>
        <span className="nl-qem-scanner" />
      </div>
      <span className="nl-vis-status">
        <span className="nl-st nl-st-1">
          <FontAwesomeIcon icon={faWaveSquare} /> sinal medido
        </span>
        <span className="nl-st nl-st-2">calibrando…</span>
        <span className="nl-st nl-st-3">
          <FontAwesomeIcon icon={faCheck} /> ruído reduzido
        </span>
      </span>
    </div>
  )
}

function VisModelo() {
  return (
    <div className="nl-vis nl-modelo" aria-hidden="true">
      <span className="nl-modelo-no">
        <FontAwesomeIcon icon={faLaptopCode} />
        <small>simulador</small>
      </span>
      <span className="nl-modelo-trilho">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={i === 1 || i === 4 ? 'is-erro' : ''} style={{ '--i': i }} />
        ))}
      </span>
      <span className="nl-modelo-no nl-modelo-hw">
        <FontAwesomeIcon icon={faMicrochip} />
        <small>hardware</small>
      </span>
    </div>
  )
}

const CARDS = [
  { t: 'Correção de erros (QEC)', d: 'Junta vários qubits físicos em um qubit lógico, mais estável, que detecta e corrige erros.', Vis: VisQEC },
  { t: 'Mitigação (QEM)', d: 'Usa calibração e pós-processamento para reduzir o efeito do ruído nos processadores atuais.', Vis: VisQEM },
  { t: 'Modelagem de ruído', d: 'Simuladores reproduzem o ruído para testar algoritmos antes de rodar no hardware real.', Vis: VisModelo },
]

export default function NoiseLab() {
  return (
    <>
      <div data-reveal style={{ '--d': '0.2s' }}>
        <Histograma />
      </div>
      <p className="nl-sub" data-reveal>
        Como a ciência lida com o ruído hoje:
      </p>
      <div className="lp-grid-3 nl-cards">
        {CARDS.map(({ t, d, Vis }, i) => (
          <article key={t} className="lp-card" data-reveal style={{ '--d': `${0.1 + i * 0.12}s` }}>
            <Vis />
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </>
  )
}
