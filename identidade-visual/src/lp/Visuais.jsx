import { Children, cloneElement, isValidElement, useEffect, useId, useRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRightArrowLeft,
  faAtom,
  faBoxArchive,
  faBrain,
  faFileLines,
  faLock,
  faLockOpen,
  faMagnifyingGlass,
  faShieldHalved,
  faUserSecret,
} from '@fortawesome/free-solid-svg-icons'

/** Quebra o texto em palavras que sobem uma a uma quando o título aparece. */
export function Words({ children }) {
  let n = 0
  const walk = (node) => {
    if (typeof node === 'string') {
      return node.split(/(\s+)/).map((p, k) =>
        p === '' || /^\s+$/.test(p) ? (
          p
        ) : (
          <span key={`${n}-${k}`} className="lp-w">
            <span style={{ '--wi': n++ }}>{p}</span>
          </span>
        ),
      )
    }
    if (isValidElement(node) && node.props.children != null) {
      return cloneElement(node, undefined, Children.map(node.props.children, walk))
    }
    return node
  }
  return Children.map(children, walk)
}

/** Hero: cadeado no centro de um átomo, como na capa do deck. */
export function AtomoCadeado({ size = 420 }) {
  // ids únicos: o átomo aparece mais de uma vez na página
  const uid = useId().replace(/:/g, '')
  return (
    <div className="v-atomo" style={{ '--s': `${size}px` }} aria-hidden="true">
      <svg viewBox="0 0 400 400">
        <defs>
          <radialGradient id={`${uid}-glow`}>
            <stop offset="0%" stopColor="#3b8eea" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#3b8eea" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#3b8eea" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill={`url(#${uid}-glow)`} />
        <circle cx="200" cy="200" r="186" fill="none" stroke="#3b8eea" strokeOpacity="0.35" strokeDasharray="2 6" />
        {[0, 60, -60].map((r, i) => (
          <g key={r} transform={`rotate(${r} 200 200)`}>
            <g className="v-orbita" style={{ '--i': i }}>
              <ellipse
                id={`${uid}-orb-${i}`}
                cx="200"
                cy="200"
                rx="168"
                ry="66"
                fill="none"
                stroke={i === 1 ? '#5bbcff' : '#3b8eea'}
                strokeWidth="2.2"
                strokeOpacity="0.85"
              />
              <circle r="7" fill={i === 1 ? '#5bbcff' : '#7db8ff'}>
                <animateMotion dur={`${5 + i * 1.6}s`} repeatCount="indefinite" begin={`${i * -1.3}s`}>
                  <mpath href={`#${uid}-orb-${i}`} />
                </animateMotion>
              </circle>
            </g>
          </g>
        ))}
        <circle cx="200" cy="200" r="50" fill="#07101f" stroke="#7db8ff" strokeWidth="3" />
      </svg>
      <span className="v-atomo-lock">
        <FontAwesomeIcon icon={faLock} />
      </span>
    </div>
  )
}

/**
 * Bit clássico x qubit.
 * Bit: sempre um valor definido, alternando entre 0 e 1.
 * Qubit: vetor 3D na esfera de Bloch, passeando entre |0⟩ e |1⟩ (superposição), com as
 * probabilidades ao vivo. A cada ciclo ele é medido: colapsa num polo, sorteado pela
 * probabilidade daquele instante, e depois volta à superposição.
 */
const BLOCH = { R: 80, cx: 100, cy: 100, sa: 0.28 } // sa = inclinação da câmera
const RASTRO = 28
const CICLO = 7.5 // s
const MEDE = 5.0 // quando mede
const COLAPSA = 0.4 // quanto demora para cair no polo
const SOLTA = 0.9 // quanto demora para voltar à superposição

export function BitQubit() {
  const uid = useId().replace(/:/g, '')
  const raiz = useRef(null)
  const vetor = useRef(null)
  const ponta = useRef(null)
  const anel = useRef(null)
  const rastro = useRef([])
  const barra0 = useRef(null)
  const barra1 = useRef(null)
  const num0 = useRef(null)
  const num1 = useRef(null)
  const estado = useRef(null)

  useEffect(() => {
    const { R, cx, cy, sa } = BLOCH
    const ca = Math.sqrt(1 - sa * sa)
    const proj = (th, ph) => {
      const x = Math.sin(th) * Math.cos(ph)
      const y = Math.sin(th) * Math.sin(ph) // + = atrás da esfera
      const z = Math.cos(th)
      return [cx + R * x, cy - R * (z * ca + y * sa), -y]
    }
    const ease = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k))
    // passeio do vetor em superposição
    const passeio = (t) => 1.5708 + 1.25 * Math.sin(t * 0.55)
    const hist = []
    let medida = null // { thIni, polo, ciclo }
    let ultimoTexto = ''
    let ultimoQuadro = 0
    let visivel = true
    let raf = 0
    const t0 = performance.now()

    const escreverProb = (th) => {
      const p0 = Math.cos(th / 2) ** 2
      const a = Math.round(p0 * 100)
      if (barra0.current) barra0.current.style.transform = `scaleX(${p0.toFixed(3)})`
      if (barra1.current) barra1.current.style.transform = `scaleX(${(1 - p0).toFixed(3)})`
      if (num0.current && num0.current.textContent !== `${a}%`) num0.current.textContent = `${a}%`
      if (num1.current && num1.current.textContent !== `${100 - a}%`) num1.current.textContent = `${100 - a}%`
    }
    const escreverEstado = (txt, medido) => {
      if (txt === ultimoTexto || !estado.current) return
      ultimoTexto = txt
      estado.current.textContent = txt
      raiz.current?.classList.toggle('is-medido', medido)
    }

    const quadro = (t) => {
      const ciclo = Math.floor(t / CICLO)
      const c = t - ciclo * CICLO
      const ph = t * 1.15
      let th = passeio(t)
      let medido = false

      if (c >= MEDE) {
        if (!medida || medida.ciclo !== ciclo) {
          // sorteia o resultado com a probabilidade do instante da medição
          const p1 = Math.sin(th / 2) ** 2
          medida = { thIni: th, polo: Math.random() < p1 ? Math.PI : 0, ciclo }
        }
        const k = ease((c - MEDE) / COLAPSA)
        th = medida.thIni + (medida.polo - medida.thIni) * k
        medido = k >= 1
      } else if (medida && medida.ciclo === ciclo - 1 && c < SOLTA) {
        // volta do polo para a superposição
        const k = ease(c / SOLTA)
        th = medida.polo + (th - medida.polo) * k
      }

      const [x, y, frente] = proj(th, ph)
      const v = vetor.current
      if (v) {
        v.setAttribute('x2', x.toFixed(1))
        v.setAttribute('y2', y.toFixed(1))
        v.style.opacity = (0.55 + 0.45 * (frente + 1) * 0.5).toFixed(2)
      }
      if (ponta.current) {
        ponta.current.setAttribute('cx', x.toFixed(1))
        ponta.current.setAttribute('cy', y.toFixed(1))
        ponta.current.setAttribute('r', (5.5 + 2.5 * frente).toFixed(1))
      }
      // rastro: some enquanto está medido
      hist.push([x, y])
      if (hist.length > RASTRO) hist.shift()
      rastro.current.forEach((el, i) => {
        if (!el) return
        const p = hist[hist.length - 1 - i]
        if (!p || medido) {
          el.style.opacity = '0'
          return
        }
        el.setAttribute('cx', p[0].toFixed(1))
        el.setAttribute('cy', p[1].toFixed(1))
        el.style.opacity = ((1 - i / RASTRO) * 0.45).toFixed(2)
      })
      // anel que pisca no colapso
      if (anel.current) {
        const f = (c - MEDE - COLAPSA) / 0.7
        const on = c >= MEDE + COLAPSA && f <= 1
        anel.current.setAttribute('cx', x.toFixed(1))
        anel.current.setAttribute('cy', y.toFixed(1))
        anel.current.setAttribute('r', (8 + 22 * Math.max(0, f)).toFixed(1))
        anel.current.style.opacity = on ? (1 - f).toFixed(2) : '0'
      }
      escreverProb(th)
      escreverEstado(medido ? `Medido: |${medida.polo ? 1 : 0}⟩` : 'Superposição', medido)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      quadro(1.2)
      return
    }
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (!visivel || document.hidden || now - ultimoQuadro < 30) return
      if (raiz.current?.closest('.is-coberta')) return
      ultimoQuadro = now
      quadro((now - t0) / 1000)
    }
    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting
    })
    if (raiz.current) io.observe(raiz.current)
    quadro(0)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  const { R, cx, cy, sa } = BLOCH
  const ca = Math.sqrt(1 - sa * sa)
  const yPolo0 = cy - R * ca
  const yPolo1 = cy + R * ca
  const ry = R * sa

  return (
    <div
      ref={raiz}
      className="v-bq"
      role="img"
      aria-label="Um bit vale sempre 0 ou 1. Um qubit fica entre 0 e 1 até ser medido; na medição ele cai em 0 ou em 1."
    >
      <div className="v-bq-col">
        <div className="v-bit" aria-hidden="true">
          <span className="v-bit-luz" />
          <span className="v-bit-cel is-0">0</span>
          <span className="v-bit-cel is-1">1</span>
        </div>
        <span className="lp-tag">Bit: 0 ou 1</span>
        <span className="v-bq-nota">sempre um valor definido</span>
      </div>

      <div className="v-bq-col">
        <svg className="v-bloch" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-esf`} cx="36%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#5bbcff" stopOpacity="0.3" />
              <stop offset="60%" stopColor="#1d4ed8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#0b1a33" stopOpacity="0.05" />
            </radialGradient>
          </defs>
          <circle cx={cx} cy={cy} r={R} fill={`url(#${uid}-esf)`} stroke="#5bbcff" strokeWidth="1.6" />
          {/* equador: metade de trás tracejada, metade da frente cheia */}
          <path d={`M${cx - R} ${cy} A${R} ${ry} 0 0 1 ${cx + R} ${cy}`} fill="none" stroke="#5bbcff" strokeOpacity="0.35" strokeDasharray="3 4" />
          <path d={`M${cx - R} ${cy} A${R} ${ry} 0 0 0 ${cx + R} ${cy}`} fill="none" stroke="#5bbcff" strokeOpacity="0.7" />
          {/* meridiano */}
          <ellipse cx={cx} cy={cy} rx={R * 0.38} ry={R} fill="none" stroke="#5bbcff" strokeOpacity="0.18" />
          <line x1={cx} y1={yPolo0} x2={cx} y2={yPolo1} stroke="#5bbcff" strokeOpacity="0.35" />
          <circle cx={cx} cy={yPolo0} r="3" fill="#7db8ff" />
          <circle cx={cx} cy={yPolo1} r="3" fill="#7db8ff" />
          <text x={cx + 8} y={yPolo0 - 6} className="v-bloch-t">|0⟩</text>
          <text x={cx + 8} y={yPolo1 + 14} className="v-bloch-t">|1⟩</text>
          {Array.from({ length: RASTRO }, (_, i) => (
            <circle
              key={i}
              ref={(el) => {
                rastro.current[i] = el
              }}
              r={Math.max(1, 3 - i * 0.08)}
              fill="#7db8ff"
              style={{ opacity: 0 }}
            />
          ))}
          <line ref={vetor} x1={cx} y1={cy} x2={cx} y2={yPolo0} stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
          <circle ref={anel} cx={cx} cy={yPolo0} r="8" fill="none" stroke="#fff" strokeWidth="2" style={{ opacity: 0 }} />
          <circle ref={ponta} cx={cx} cy={yPolo0} r="7" fill="#5bbcff" className="v-bloch-ponta" />
          <circle cx={cx} cy={cy} r="3.5" fill="#fff" />
        </svg>
        <span className="lp-tag">Qubit: 0 e 1</span>
        <span ref={estado} className="v-bq-estado">
          Superposição
        </span>
        <div className="v-probs" aria-hidden="true">
          <div className="v-prob">
            <span>|0⟩</span>
            <span className="v-prob-barra">
              <i ref={barra0} />
            </span>
            <b ref={num0}>50%</b>
          </div>
          <div className="v-prob is-1">
            <span>|1⟩</span>
            <span className="v-prob-barra">
              <i ref={barra1} />
            </span>
            <b ref={num1}>50%</b>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Harvest now, decrypt later: o pacote viaja pela linha do tempo até o cadeado abrir. */
const COLHEITA_ICONES = [faUserSecret, faLock, faBoxArchive, faLockOpen]
export function Colheita({ etapas }) {
  return (
    <div className="v-colheita" data-reveal-group>
      <div className="v-colheita-trilho" aria-hidden="true">
        <span className="v-colheita-linha" />
        <span className="v-colheita-carro">
          <span className="v-colheita-pacote">
            <FontAwesomeIcon icon={faFileLines} />
          </span>
        </span>
      </div>
      <ol className="v-colheita-nos">
        {etapas.map((e, i) => (
          <li key={e.t} style={{ '--i': i }} className={e.risco ? 'is-risco' : ''}>
            <span className="v-colheita-no">
              <FontAwesomeIcon icon={COLHEITA_ICONES[i]} />
            </span>
            <span className={`lp-tag ${e.risco ? 'lp-tag-risco' : ''}`}>{e.t}</span>
            <p>{e.d}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

/**
 * Vazamento: o dado é interceptado hoje, fica guardado enquanto os anos passam
 * (o anel enche até os 20 anos de sigilo necessários) e, no ano 12, um computador
 * quântico quebra a chave: o dado vaza 8 anos antes do prazo.
 */
const VZ = { ciclo: 9.5, chega: 1.2, espera: 4.2, ano: 12, prazo: 20 }
const VZ_R = 140
const VZ_C = 2 * Math.PI * VZ_R
const VZ_LEGENDA = {
  intercepta: 'Hoje: o dado criptografado é interceptado.',
  espera: 'Guardado sem ser lido, esperando a tecnologia chegar.',
  quebra: 'Um computador quântico quebra a chave.',
  vaza: 'O dado vaza 8 anos antes do fim do sigilo.',
}

export function Vazamento() {
  const raiz = useRef(null)
  const anel = useRef(null)
  const anos = useRef(null)
  const legenda = useRef(null)

  useEffect(() => {
    const el = raiz.current
    let fase = ''
    let txtAnos = ''
    const aplicar = (t) => {
      const { chega, espera, ano, prazo } = VZ
      const a = Math.max(0, Math.min(ano, ((t - chega) / espera) * ano))
      const f =
        t < chega ? 'intercepta' : t < chega + espera ? 'espera' : t < chega + espera + 0.7 ? 'quebra' : 'vaza'
      if (f !== fase) {
        fase = f
        el.dataset.fase = f
        if (legenda.current) legenda.current.textContent = VZ_LEGENDA[f]
      }
      const n = Math.floor(a)
      const txt = n === 0 ? 'hoje' : `+${n} ${n === 1 ? 'ano' : 'anos'}`
      if (txt !== txtAnos && anos.current) {
        txtAnos = txt
        anos.current.textContent = txt
      }
      if (anel.current) anel.current.style.strokeDashoffset = (VZ_C * (1 - a / prazo)).toFixed(1)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      aplicar(VZ.ciclo - 1)
      return
    }
    let raf = 0
    let visivel = true
    let t0 = performance.now()
    let ultimo = 0
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (!visivel || document.hidden || now - ultimo < 30) return
      if (el.closest('.is-coberta')) return
      ultimo = now
      aplicar(((now - t0) / 1000) % VZ.ciclo)
    }
    const io = new IntersectionObserver(([e]) => {
      // recomeça a história sempre que volta para a tela
      if (e.isIntersecting && !visivel) t0 = performance.now()
      visivel = e.isIntersecting
    })
    io.observe(el)
    aplicar(0)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  // marcas de ano em volta do anel
  const marcas = Array.from({ length: VZ.prazo }, (_, i) => {
    const ang = (i / VZ.prazo) * Math.PI * 2
    const r1 = VZ_R + 10
    const r2 = VZ_R + (i % 5 === 0 ? 20 : 15)
    return { i, x1: 180 + r1 * Math.sin(ang), y1: 180 - r1 * Math.cos(ang), x2: 180 + r2 * Math.sin(ang), y2: 180 - r2 * Math.cos(ang) }
  })
  const angQ = (VZ.ano / VZ.prazo) * Math.PI * 2
  const q = { x: 50 + (VZ_R / 360) * 100 * Math.sin(angQ), y: 50 - (VZ_R / 360) * 100 * Math.cos(angQ) }

  return (
    <div
      ref={raiz}
      className="v-vaz"
      data-fase="intercepta"
      role="img"
      aria-label="O dado é interceptado hoje e guardado. Ele precisa ficar em sigilo por 20 anos, mas no ano 12 um computador quântico quebra a chave e o dado vaza."
    >
      <div className="v-vaz-palco">
        <svg viewBox="0 0 360 360" aria-hidden="true">
          {marcas.map((m) => (
            <line key={m.i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} className={`v-vaz-marca ${m.i % 5 === 0 ? 'is-forte' : ''}`} />
          ))}
          <circle cx="180" cy="180" r={VZ_R} className="v-vaz-trilho" />
          {/* o que ainda faltava de sigilo quando vazou */}
          <circle
            cx="180"
            cy="180"
            r={VZ_R}
            className="v-vaz-resto"
            strokeDasharray={`${(VZ_C * (VZ.prazo - VZ.ano)) / VZ.prazo} ${VZ_C}`}
            strokeDashoffset={-(VZ_C * VZ.ano) / VZ.prazo}
          />
          <circle ref={anel} cx="180" cy="180" r={VZ_R} className="v-vaz-anel" strokeDasharray={VZ_C} strokeDashoffset={VZ_C} />
          <text x="180" y="22" className="v-vaz-rot">0</text>
          <text x="180" y="352" className="v-vaz-rot">10 anos</text>
          <text x="352" y="184" className="v-vaz-rot is-dir">5</text>
          <text x="8" y="184" className="v-vaz-rot is-esq">15</text>
        </svg>

        <span className="v-vaz-q" style={{ left: `${q.x}%`, top: `${q.y}%` }}>
          <FontAwesomeIcon icon={faAtom} />
        </span>

        <div className="v-vaz-centro">
          <span className="v-vaz-doc">
            <FontAwesomeIcon icon={faFileLines} />
            <span className="v-vaz-cadeado">
              <FontAwesomeIcon icon={faLock} className="is-fechado" />
              <FontAwesomeIcon icon={faLockOpen} className="is-aberto" />
            </span>
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} className="v-vaz-gota" style={{ '--a': `${i * 30 + 8}deg`, '--i': i }} />
            ))}
          </span>
          <b ref={anos} className="v-vaz-anos">
            hoje
          </b>
          <small>de 20 anos de sigilo</small>
        </div>
      </div>
      <p ref={legenda} className="v-vaz-legenda" aria-hidden="true">
        {VZ_LEGENDA.intercepta}
      </p>
    </div>
  )
}

/** Um escudo no centro, quatro produtos ligados a ele. */
const HUB = [
  { t: 'Risk Scanner', i: faMagnifyingGlass, x: 14, y: 18 },
  { t: 'Shield Encryption', i: faLock, x: 86, y: 18 },
  { t: 'AI Threat Intel', i: faBrain, x: 14, y: 82 },
  { t: 'Simulation Lab', i: faAtom, x: 86, y: 82 },
]
export function HubShield() {
  return (
    <div className="v-hub" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {HUB.map((h, i) => (
          <line key={h.t} x1="50" y1="50" x2={h.x} y2={h.y} className="v-hub-linha" style={{ '--i': i }} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <span className="v-hub-centro">
        <FontAwesomeIcon icon={faShieldHalved} />
        <small>Qubo Shield</small>
      </span>
      {HUB.map((h, i) => (
        <span key={h.t} className="v-hub-no" style={{ left: `${h.x}%`, top: `${h.y}%`, '--i': i }}>
          <span className="lp-ico">
            <FontAwesomeIcon icon={h.i} />
          </span>
          <small>{h.t}</small>
        </span>
      ))}
    </div>
  )
}

/** Sistema A x Sistema B: mesmo algoritmo, prioridades diferentes. */
export function Prioridade() {
  const sist = [
    { n: 'Sistema A', dado: 'Dados públicos', sigilo: 'sigilo: nenhum', s: 8, prio: 'Pode esperar' },
    { n: 'Sistema B', dado: 'Dados financeiros', sigilo: 'sigilo: 20 anos', s: 100, prio: 'Migrar primeiro', top: true },
  ]
  return (
    <div className="v-prio" data-reveal-group>
      <span className="lp-tag">Exemplo de prioridade</span>
      <div className="v-prio-grid">
        {sist.map((x, i) => (
          <div key={x.n} className={`v-prio-card ${x.top ? 'is-top' : ''}`} style={{ '--i': i, '--s': `${x.s}%` }}>
            <div className="v-prio-head">
              <b>{x.n}</b>
              <span className={`v-prio-badge ${x.top ? 'is-top' : ''}`}>{x.top ? '1º · ' : ''}{x.prio}</span>
            </div>
            <span className="v-prio-linha">
              <FontAwesomeIcon icon={faLockOpen} /> Algoritmo vulnerável
            </span>
            <span className="v-prio-linha">
              <FontAwesomeIcon icon={faArrowRightArrowLeft} /> {x.dado} · {x.sigilo}
            </span>
            <span className="v-prio-urg">
              <small>urgência</small>
              <span className="v-prio-medidor">
                <span />
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Medidor de risco que sobe conforme os sinais aparecem. */
export function MedidorRisco({ valor = 92 }) {
  const r = 52
  const c = Math.PI * r
  return (
    <div className="v-risco" style={{ '--c': `${c}px`, '--v': valor / 100 }}>
      <svg viewBox="0 0 128 72" aria-hidden="true">
        <path d="M12 66 A52 52 0 0 1 116 66" fill="none" stroke="rgba(242,240,235,0.1)" strokeWidth="10" strokeLinecap="round" />
        <path className="v-risco-arco" d="M12 66 A52 52 0 0 1 116 66" fill="none" strokeWidth="10" strokeLinecap="round" />
      </svg>
      <div className="v-risco-num">
        <b>{valor}</b>
        <small>score de risco</small>
      </div>
    </div>
  )
}

/** Receita simulada: barra empilhada pelos três planos. */
export function MixReceita() {
  const seg = [
    { t: 'Starter', q: '10 × R$ 3.500', v: 35 },
    { t: 'Business', q: '8 × R$ 12.000', v: 96 },
    { t: 'Enterprise', q: '4 × R$ 30.000', v: 120 },
  ]
  const total = seg.reduce((a, s) => a + s.v, 0)
  return (
    <div className="v-mix" data-reveal-group>
      <div className="v-mix-barra">
        {seg.map((s, i) => (
          <span key={s.t} className={`v-mix-seg is-${i}`} style={{ '--w': `${(s.v / total) * 100}%`, '--i': i }}>
            <b>R$ {s.v} mil</b>
          </span>
        ))}
      </div>
      <div className="v-mix-leg">
        {seg.map((s, i) => (
          <span key={s.t}>
            <i className={`is-${i}`} /> {s.t} <small>{s.q}</small>
          </span>
        ))}
      </div>
    </div>
  )
}
