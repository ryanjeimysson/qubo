import DotField from './components/DotField.jsx'
import DotMark from './components/DotMark.jsx'

/* 01 · Conceito — 1200×760 */
export function Conceito() {
  return (
    <>
      <div className="fill">
        <DotField color="var(--azul)" pattern="interferencia" fade="direita" />
      </div>
      <div
        className="fill"
        style={{ padding: '64px 72px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
      >
        <p className="eyebrow">Desafio IBM Quantum — identidade visual</p>
        <div style={{ maxWidth: 540, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <h1 style={{ fontWeight: 300, fontSize: 76, lineHeight: 1, letterSpacing: '-0.02em' }}>
            Cada ponto é um qubit.
          </h1>
          <p style={{ fontSize: 22, lineHeight: 1.45, color: 'var(--texto-2)' }}>
            Um qubit guarda uma probabilidade. Na nossa marca, cada ponto também: quanto maior, mais chance aquela
            resposta tem de aparecer na medição. O grid inteiro é um estado quântico em movimento.
          </p>
        </div>
        <div className="mono" style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, color: 'var(--texto-3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {[3, 7, 12].map((d, i) => (
              <span
                key={d}
                style={{ width: d, height: d, borderRadius: '50%', background: 'var(--azul)', opacity: 0.5 + i * 0.25 }}
              />
            ))}
          </div>
          <span>tamanho do ponto = probabilidade de medição</span>
        </div>
      </div>
    </>
  )
}

/* 02 · Nomes — 1200×760 */
const nomes = [
  {
    forma: 'qubo',
    nome: 'Qubo',
    tag: 'otimização',
    cor: 'var(--azul)',
    texto:
      'Vem de QUBO, o formato matemático em que um problema de negócio vira algo que o computador quântico consegue resolver. Curto, fácil de lembrar e diz exatamente o que fazemos.',
  },
  {
    forma: 'amplitude',
    nome: 'Amplitude',
    tag: 'probabilidade',
    cor: 'var(--laranja)',
    texto:
      'Na física quântica, a amplitude define a chance de cada resposta aparecer. Para a empresa, a leitura é direta: ampliar o alcance das decisões.',
  },
  {
    forma: 'ket',
    nome: '|ket⟩',
    tag: 'notação',
    cor: 'var(--luz)',
    texto:
      'É como os físicos escrevem um estado quântico: |ψ⟩. Três letras, cara de marca técnica, e os sinais | e ⟩ já viram elemento gráfico.',
  },
]

export function Nomes() {
  return (
    <div style={{ height: '100%', padding: '64px 72px', display: 'flex', flexDirection: 'column', gap: 40 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <p className="eyebrow">Para a equipe votar</p>
        <h2 style={{ fontWeight: 300, fontSize: 48, lineHeight: 1.05, letterSpacing: '-0.015em' }}>
          Três nomes, uma ideia: probabilidade virando decisão.
        </h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24, flexGrow: 1 }}>
        {nomes.map((n) => (
          <div key={n.nome} className="card">
            <DotMark forma={n.forma} color={n.cor} />
            <h3 style={{ fontWeight: 400, fontSize: 64, lineHeight: 1, letterSpacing: '-0.02em' }}>{n.nome}</h3>
            <p
              className="mono"
              style={{ fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: n.cor }}
            >
              {n.tag}
            </p>
            <p style={{ fontSize: 19, lineHeight: 1.45, color: 'var(--texto-2)' }}>{n.texto}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 03 · Cores e tipografia — 1200×760 */
const cores = [
  { nome: 'Vácuo', hex: '#050506', uso: 'fundo de tudo', borda: true },
  { nome: 'Luz', hex: '#F2F0EB', uso: 'texto' },
  { nome: 'Azul qubit', hex: '#3B8EEA', uso: 'tecnologia' },
  { nome: 'Laranja medição', hex: '#E8714A', uso: 'negócio' },
]

export function Sistema() {
  const rotulo = { fontSize: 12, color: 'var(--texto-3)' }
  const bloco = { display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 28, borderBottom: '1px solid var(--linha)' }
  return (
    <div
      style={{
        height: '100%',
        padding: '64px 72px',
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: 64,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <p className="eyebrow">Cores</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16 }}>
          {cores.map((c) => (
            <div key={c.hex} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  height: 120,
                  borderRadius: 12,
                  background: c.hex,
                  border: c.borda ? '1px solid rgba(242,240,235,0.18)' : 'none',
                }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontSize: 20 }}>{c.nome}</span>
                <span className="mono" style={rotulo}>
                  {c.hex} · {c.uso}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 18, lineHeight: 1.5, color: 'var(--texto-2)' }}>
          Uma cor de destaque por peça. Azul quando falamos da tecnologia; laranja quando falamos do resultado para a
          empresa.
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <p className="eyebrow">Tipografia</p>
        <div style={bloco}>
          <span className="mono" style={rotulo}>Newsreader Light — títulos e frases</span>
          <span style={{ fontWeight: 300, fontSize: 52, lineHeight: 1.02, letterSpacing: '-0.02em' }}>
            Decisões melhores, em superposição.
          </span>
        </div>
        <div style={bloco}>
          <span className="mono" style={rotulo}>Newsreader Regular — texto corrido</span>
          <span style={{ fontSize: 20, lineHeight: 1.45, color: 'var(--texto-2)' }}>
            Transformamos um problema da empresa em um circuito quântico e comparamos a resposta com a solução
            clássica.
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span className="mono" style={rotulo}>IBM Plex Mono — rótulos, dados e código</span>
          <span className="mono" style={{ fontSize: 26, color: 'var(--azul)' }}>
            |ψ⟩ = α|0⟩ + β|1⟩
          </span>
        </div>
      </div>
    </div>
  )
}

/* 04 · Slide de abertura — 1600×900 */
export function Slide() {
  return (
    <>
      <div className="fill">
        <DotField color="var(--azul)" pattern="interferencia" fade="topo" />
      </div>
      <div
        className="fill"
        style={{ padding: '80px 96px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 40 }}
      >
        <p className="eyebrow" style={{ fontSize: 15 }}>
          Desafio IBM Quantum · 25 nov 2026
        </p>
        <h1 style={{ maxWidth: 1100, fontWeight: 300, fontSize: 96, lineHeight: 1, letterSpacing: '-0.025em' }}>
          Otimização quântica para as decisões da sua empresa.
        </h1>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 40,
            paddingTop: 32,
            borderTop: '1px solid rgba(242,240,235,0.16)',
          }}
        >
          <span style={{ fontSize: 26, color: 'var(--texto-2)' }}>Qubo</span>
          <span className="mono" style={{ fontSize: 15, color: 'var(--texto-3)' }}>
            Ryan Jeimysson · Isabelly Bustamante · Lucas Scomparin
          </span>
        </div>
      </div>
    </>
  )
}

/* 05 · Post — 1080×1350 */
export function Post() {
  return (
    <>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: -220,
          bottom: 120,
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: 'var(--laranja)',
          opacity: 0.22,
          filter: 'blur(140px)',
        }}
      />
      <div className="fill">
        <DotField color="var(--laranja)" pattern="onda" fade="topo" />
      </div>
      <div
        className="fill"
        style={{ padding: '88px 88px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 36 }}
      >
        <DotMark forma="qubo" color="var(--luz)" cell={14} />
        <h2 style={{ fontWeight: 300, fontSize: 80, lineHeight: 1.02, letterSpacing: '-0.02em' }}>
          A melhor combinação entre milhões de possibilidades.
        </h2>
        <p style={{ maxWidth: 760, fontSize: 26, lineHeight: 1.4, color: 'var(--texto-2)' }}>
          Rotas, escalas e investimentos resolvidos com computação quântica.
        </p>
        <p className="mono" style={{ fontSize: 15, letterSpacing: '0.06em', color: 'var(--texto-3)' }}>
          Qubo · Desafio IBM Quantum
        </p>
      </div>
    </>
  )
}
