import { useEffect, useRef, useState } from 'react'
import DotField from '../components/DotField.jsx'
import DotMark from '../components/DotMark.jsx'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRightArrowLeft,
  faAtom,
  faBoxArchive,
  faBrain,
  faBuildingColumns,
  faChessKnight,
  faCloud,
  faFileContract,
  faFingerprint,
  faHeartPulse,
  faKey,
  faLandmark,
  faLock,
  faLockOpen,
  faMagnifyingGlass,
  faShieldHalved,
  faUmbrella,
  faUser,
  faUserSecret,
  faCertificate,
  faServer,
  faRobot,
  faGears,
  faGaugeHigh,
  faPlug,
  faListCheck,
  faRoute,
  faRotate,
  faDesktop,
  faSignature,
  faHashtag,
  faClock,
  faMobileScreen,
  faDownload,
  faShuffle,
  faTriangleExclamation,
  faBan,
  faUserSlash,
  faBell,
  faSeedling,
  faBriefcase,
  faBuilding,
  faBookOpen,
  faFlask,
  faFileSignature,
  faEarthAmericas,
  faRocket,
  faCompassDrafting,
  faCode,
  faMicrochip,
  faChartLine,
  faPaperPlane,
  faChevronRight,
} from '@fortawesome/free-solid-svg-icons'
import {
  BitQubit,
  Colheita,
  HubShield,
  MedidorRisco,
  MixReceita,
  Prioridade,
  Vazamento,
  Words,
} from './Visuais.jsx'
import './lp.css'

const Ico = ({ icon, risco }) => (
  <span className={`lp-ico ${risco ? 'lp-ico-risco' : ''}`} aria-hidden="true">
    <FontAwesomeIcon icon={icon} />
  </span>
)

const chips = ['IA', 'Pós-quântica', 'Defesa ativa']

const dadosBanco = [
  { t: 'Dados pessoais e bancários', i: faUser },
  { t: 'Histórico de transações', i: faArrowRightArrowLeft },
  { t: 'Contratos e documentos', i: faFileContract },
  { t: 'Chaves criptográficas', i: faKey },
  { t: 'Informações de autenticação', i: faFingerprint },
  { t: 'Dados estratégicos', i: faChessKnight },
]

const fundamentos = [
  { t: 'Superposição', i: faShuffle, d: 'Um qubit combina 0 e 1 ao mesmo tempo, até ser medido.' },
  { t: 'Emaranhamento', i: faArrowRightArrowLeft, d: 'Qubits ficam correlacionados e são processados em conjunto.' },
  { t: 'Algoritmo de Shor', i: faLockOpen, d: 'Fatora números enormes de forma eficiente: a base matemática do RSA.', hot: true },
]

const colher = [
  { t: 'Hoje', d: 'O invasor intercepta dados criptografados.', i: faUserSecret },
  { t: 'Sem ler', d: 'Ainda não consegue descriptografar.', i: faLock },
  { t: 'Por anos', d: 'Guarda tudo e espera a tecnologia evoluir.', i: faBoxArchive, risco: true },
  { t: 'Futuro', d: 'Um computador quântico quebra a chave.', i: faLockOpen, risco: true },
]

const produtos = [
  { n: '01', t: 'Quantum Risk Scanner', i: faMagnifyingGlass, d: 'Encontra servidores, aplicações e certificados que usam algoritmos vulneráveis.' },
  { n: '02', t: 'Quantum Shield Encryption', i: faShieldHalved, d: 'Ferramentas e integrações para implantar criptografia pós-quântica.' },
  { n: '03', t: 'AI Threat Intelligence', i: faBrain, d: 'IA que analisa eventos, detecta comportamentos suspeitos e prioriza riscos.' },
  { n: '04', t: 'Quantum Simulation Lab', i: faAtom, d: 'Pesquisa com simuladores e computadores quânticos na nuvem.', hot: true },
]

const camadas = [
  { t: 'Infraestrutura do cliente', i: faServer, d: 'Servidores · APIs · Bancos de dados · Nuvem · Aplicações' },
  { t: 'Qubo Agent', i: faRobot, d: 'Coleta só metadados criptográficos, com processamento local', hot: true },
  { t: 'Processamento', i: faGears, d: 'Python · APIs · Filas · Validação · Normalização' },
]

const motores = [
  { t: 'AI Engine', i: faBrain, d: 'Riscos e anomalias' },
  { t: 'Crypto Engine', i: faKey, d: 'Criptografia e chaves' },
  { t: 'Q-Lab', i: faAtom, d: 'Simulação quântica', hot: true },
  { t: 'Risk Engine', i: faChartLine, d: 'Prioridade e relatórios' },
]

const etapas = [
  { t: 'Conexão', i: faPlug, d: 'Agente autorizado na infraestrutura: servidores, APIs, nuvem, certificados.' },
  { t: 'Inventário', i: faListCheck, d: 'Qual algoritmo, onde está, quem depende dele e qual o impacto.' },
  { t: 'Análise com IA', i: faBrain, d: 'Prioriza por sensibilidade, tempo de sigilo, exposição e custo.' },
  { t: 'Plano pós-quântico', i: faRoute, d: 'Roteiro de migração por protocolo, compatibilidade e desempenho.' },
  { t: 'Implantação', i: faRotate, d: 'Rotação de chaves, criptografia híbrida e monitoramento contínuo.' },
]

// largura da barra = parte do total de 250 sistemas
const painel = [
  { k: 'Analisados', i: faServer, v: 250, pct: 100, l: 'sistemas' },
  { k: 'Com criptografia', i: faLock, v: 218, pct: 87, l: 'criptografia identificada' },
  { k: 'Avaliar para PQC', i: faMagnifyingGlass, v: 86, pct: 34, l: 'precisam de avaliação', hot: true },
  { k: 'Alta prioridade', i: faTriangleExclamation, v: 24, pct: 10, l: 'migrar primeiro', risco: true },
]

const algoritmos = [
  { t: 'ML-KEM', i: faKey, d: 'troca de chaves' },
  { t: 'ML-DSA', i: faSignature, d: 'assinatura digital' },
  { t: 'SLH-DSA', i: faHashtag, d: 'assinatura por hash' },
]

const qlab = [
  { n: '01 · Simulação', i: faAtom, d: 'Circuitos e algoritmos relevantes à segurança' },
  { n: '02 · Otimização', i: faChartLine, d: 'Prioridades de migração e alocação de recursos' },
  { n: '03 · Resistência', i: faShieldHalved, d: 'Testes de robustez criptográfica' },
]

const sinais = [
  { k: 'Horário', i: faClock, v: 'Acesso às 03h17' },
  { k: 'Dispositivo', i: faMobileScreen, v: 'Aparelho desconhecido' },
  { k: 'Volume', i: faDownload, v: 'Download de 8.000 arquivos' },
  { k: 'Movimento', i: faShuffle, v: 'Tenta acessar outros sistemas' },
]

const defesa = [
  { t: 'Limita requisições', i: faGaugeHigh },
  { t: 'Bloqueia tráfego malicioso', i: faBan },
  { t: 'Revoga sessões comprometidas', i: faUserSlash },
  { t: 'Alerta a equipe de segurança', i: faBell },
]

const setores = [
  { t: 'Instituições financeiras', i: faBuildingColumns, d: 'Bancos, fintechs, corretoras e empresas de pagamento.', f: 'Dados financeiros, autenticação e transações que precisam de sigilo por anos.', hot: true },
  { t: 'Saúde', i: faHeartPulse, d: 'Prontuários e exames: sigilo de longo prazo.' },
  { t: 'Tecnologia e cloud', i: faCloud, d: 'Protegem a infraestrutura dos próprios clientes.' },
  { t: 'Governo', i: faLandmark, d: 'Informação estratégica e serviços essenciais.' },
  { t: 'Seguradoras', i: faUmbrella, d: 'Grandes volumes de dados e contratos.' },
]

const planos = [
  { n: 'Starter', ic: faSeedling, p: 'R$ 3.500', u: 'por mês · empresas de médio porte', i: ['Inventário criptográfico', 'Diagnóstico de riscos', 'Dashboard'] },
  { n: 'Business', ic: faBriefcase, p: 'R$ 12.000', u: 'por mês · fintechs', i: ['Tudo do Starter', 'Integrações corporativas', 'Recomendações de migração'] },
  { n: 'Enterprise', ic: faBuilding, p: 'R$ 30.000+', u: 'por mês · bancos e grandes empresas', i: ['Implantação dedicada', 'Relatórios de auditoria', 'SLA e suporte prioritário'], hot: true },
]

const gtm = [
  { f: 'Fase 1', i: faBookOpen, t: 'Autoridade', c: 'Estudos, relatórios e eventos', d: 'Estudos sobre criptografia pós-quântica, relatórios de risco e eventos de cibersegurança.' },
  { f: 'Fase 2', i: faFlask, t: 'Programa piloto', c: '3 empresas parceiras', d: 'Diagnóstico inicial para três empresas parceiras, com dados reais e autorização.' },
  { f: 'Fase 3', i: faFileSignature, t: 'Contratos', c: 'Risco visível, plano executável', d: 'Mostrar menos trabalho manual, visibilidade de risco e plano executável.' },
  { f: 'Fase 4', i: faEarthAmericas, t: 'Expansão', c: 'Saúde, seguros, tech e governo', d: 'Hospitais, seguradoras, tecnologia e setor público.' },
]

const roadmap = [
  { f: 'Meses 1–3', i: faCompassDrafting, t: 'Validar e arquitetar', c: 'Times de segurança, NIST, protótipo', d: 'Conversar com times de segurança, estudar padrões NIST, construir o protótipo.' },
  { f: 'Meses 4–6', i: faCode, t: 'MVP', c: 'Inventário, APIs, risco e dashboard', d: 'Agente de inventário, APIs, classificação de risco e dashboard.' },
  { f: 'Meses 7–9', i: faMicrochip, t: 'Pilotos', c: 'Testes controlados em parceiros', d: 'Ambientes controlados em parceiros, medir e corrigir.' },
  { f: 'Meses 10–12', i: faRocket, t: 'Lançamento', c: 'Primeiros contratos e versão comercial', d: 'Primeiros contratos, versão comercial e novas integrações.' },
]

const equipe = [
  {
    nome: 'Ryan Jeimysson',
    foto: `${import.meta.env.BASE_URL}equipe/ryan-gh.jpg`,
    sobre: 'Desenvolvedor full stack',
    curso: 'ADS na FIAP',
    url: 'https://www.linkedin.com/in/ryanjeimysson/',
    github: 'https://github.com/ryanjeimysson',
  },
  {
    nome: 'Isabelly Viana Chavier Bustamante Sa',
    curto: 'Isabelly Bustamante',
    foto: `${import.meta.env.BASE_URL}equipe/isabelly-gh.jpg`,
    // na foto do GitHub ela está à direita do centro: aproxima no rosto
    foco: { transform: 'scale(1.9)', transformOrigin: '58% 36%' },
    sobre: 'Dados & analytics, Python e Java',
    curso: 'ADS na FIAP',
    url: 'https://www.linkedin.com/in/isabellyvianachavierbustamantesa/',
    github: 'https://github.com/isabellyvianachavier',
  },
  {
    nome: 'Lucas Scomparin',
    foto: `${import.meta.env.BASE_URL}equipe/lucas-gh.jpg`,
    foco: { transform: 'scale(1.45)', transformOrigin: '50% 34%' },
    sobre: 'Desenvolvedor full stack',
    curso: 'ADS na FIAP',
    url: 'https://www.linkedin.com/in/lucas-scomparin/',
    github: 'https://github.com/LucScomparin',
  },
]

const time = ['CEO', 'CTO / Security', 'Quantum Researcher', 'AI Engineer', 'Software', 'DevSecOps', 'Sales']

/** Revela na rolagem todo elemento com [data-reveal] (e [data-reveal-group]). */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.lp [data-reveal], .lp [data-reveal-group]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/** Conta de 0 até `to` quando aparece na tela. */
function CountUp({ to, dur = 1600 }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setV(to)
      return
    }
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur)
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, dur])
  return <span ref={ref}>{v}</span>
}

const d = (s) => ({ '--d': `${s}s` })

const LINKS = [
  { id: 'problema', t: 'Problema' },
  { id: 'ameaca', t: 'Ameaça' },
  { id: 'solucao', t: 'Solução' },
  { id: 'como', t: 'Como funciona' },
  { id: 'mercado', t: 'Mercado' },
  { id: 'roadmap', t: 'Roadmap' },
  { id: 'equipe', t: 'Equipe' },
]

/**
 * Seções empilhadas: cada seção gruda na tela e a próxima sobe por cima.
 *
 * Desempenho: tudo é calculado pela posição "natural" de cada seção (soma das alturas,
 * medida só no resize) e pelo scrollY. Nada de getBoundingClientRect por quadro, e cada
 * variável CSS só é escrita quando muda, no elemento que usa (nunca na raiz da página,
 * o que obrigava o navegador a recalcular o estilo do site inteiro a cada quadro).
 *
 * --enter = 0..1, quanto a seção já entrou (move as transições de entrada)
 * --cover = 0..1, quanto a próxima já cobriu (escurece e recua a de baixo)
 * .is-coberta = totalmente escondida pela próxima: para de ser desenhada
 * onAtiva(id) = seção do menu que está na tela
 */
function useEmpilhar(onAtiva) {
  useEffect(() => {
    const secs = [...document.querySelectorAll('.lp-stack')]
    const hero = document.getElementById('topo')
    const barra = document.querySelector('.lp-progresso')
    const nav = document.querySelector('.lp-nav')
    const ultimo = new Map()
    const set = (el, k, v) => {
      if (!el) return
      let m = ultimo.get(el)
      if (!m) ultimo.set(el, (m = {}))
      if (m[k] !== v) {
        m[k] = v
        el.style.setProperty(k, v)
      }
    }
    const suave = (t) => {
      const x = Math.min(1, Math.max(0, t))
      return x * x * (3 - 2 * x)
    }
    let inicio = [] // topo natural de cada seção no documento
    let gruda = [] // topo em que cada seção gruda (0 ou negativo)
    let vh = window.innerHeight
    let max = 1
    let raf = 0

    const medir = () => {
      vh = window.innerHeight
      let y = 0
      inicio = []
      gruda = []
      secs.forEach((s) => {
        const h = s.offsetHeight
        // seção maior que a tela gruda pelo rodapé; menor, pelo topo
        const top = Math.min(0, vh - h)
        inicio.push(y)
        gruda.push(top)
        y += h
        // seção mais alta que a tela não usa recorte: escondia o conteúdo
        s.toggleAttribute('data-alta', h > vh + 4)
        set(s, '--top', `${top}px`)
        // recua em volta do centro da parte visível, não do topo da seção
        set(s, '--origem', `${-top + vh / 2}px`)
      })
      max = Math.max(1, document.documentElement.scrollHeight - vh)
      pedir()
    }

    const atualizar = () => {
      raf = 0
      const sy = window.scrollY
      const topo = (i) => Math.max(inicio[i] - sy, gruda[i]) // onde a seção aparece agora
      let ativa = ''
      secs.forEach((s, i) => {
        const t = topo(i)
        set(s, '--enter', suave(1 - t / vh).toFixed(3))
        if (s.id && t <= vh * 0.5) ativa = s.id
        if (i + 1 < secs.length) {
          const tp = topo(i + 1)
          set(s, '--cover', suave(1 - tp / vh).toFixed(3))
          // a próxima já chegou ao topo: esta fica 100% escondida, não precisa desenhar
          const coberta = inicio[i + 1] - sy <= 0
          if (s.classList.contains('is-coberta') !== coberta) s.classList.toggle('is-coberta', coberta)
        }
      })
      const prog = (sy / max).toFixed(4)
      set(barra, '--prog', prog)
      set(nav, '--prog', prog)
      if (sy < vh * 1.5) set(hero, '--syn', String(Math.round(sy)))
      onAtiva(ativa)
    }
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(atualizar)
    }
    const ro = new ResizeObserver(medir)
    secs.forEach((s) => ro.observe(s))
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', medir)
    medir()
    atualizar()
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', medir)
      cancelAnimationFrame(raf)
    }
  }, [onAtiva])
}

/** Ao descer, a nav se recolhe numa pílula pequena; ao subir, abre de novo. */
function useNavCompacta() {
  const [compacta, setCompacta] = useState(false)
  useEffect(() => {
    let ultimo = window.scrollY
    let raf = 0
    const ver = () => {
      raf = 0
      const y = window.scrollY
      if (y < 160) setCompacta(false)
      else if (y > ultimo + 6) setCompacta(true)
      else if (y < ultimo - 6) setCompacta(false)
      ultimo = y
    }
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(ver)
    }
    window.addEventListener('scroll', pedir, { passive: true })
    return () => {
      window.removeEventListener('scroll', pedir)
      cancelAnimationFrame(raf)
    }
  }, [])
  return [compacta, setCompacta]
}

/**
 * Links internos: com seções sticky o navegador erra a posição da âncora,
 * então a posição real é a soma das alturas das seções anteriores.
 */
function useAncoras() {
  useEffect(() => {
    const posicao = (id) => {
      const alvo = document.getElementById(id)
      if (!alvo) return null
      const secao = alvo.closest('.lp-stack') ?? alvo
      let y = 0
      for (const s of document.querySelectorAll('.lp-stack')) {
        if (s === secao) return y
        y += s.offsetHeight
      }
      return null
    }
    const ir = (id, behavior) => {
      const y = posicao(id)
      if (y == null) return false
      window.scrollTo({ top: y, behavior })
      return true
    }
    const clicar = (e) => {
      const a = e.target.closest?.('.lp a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (ir(id, suave ? 'smooth' : 'auto')) {
        e.preventDefault()
        history.replaceState(null, '', `#${id}`)
      }
    }
    document.addEventListener('click', clicar)
    // o navegador restauraria a rolagem antiga por cima da nossa
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    let t = 0
    if (location.hash) {
      // de novo quando as fontes carregarem, porque as alturas mudam
      t = setTimeout(() => ir(location.hash.slice(1), 'auto'), 150)
      document.fonts?.ready.then(() => ir(location.hash.slice(1), 'auto'))
    }
    return () => {
      document.removeEventListener('click', clicar)
      clearTimeout(t)
    }
  }, [])
}

/** Brilho que segue o mouse dentro dos cards. */
function useBrilho() {
  useEffect(() => {
    const mover = (e) => {
      const card = e.target.closest?.('.lp-card, .v-prio-card, .lp-flow-step')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', mover, { passive: true })
    return () => window.removeEventListener('pointermove', mover)
  }, [])
}

export default function Landing() {
  useReveal()
  const [ativoBruto, setAtivo] = useState('')
  useEmpilhar(setAtivo)
  const ativo = LINKS.some((l) => l.id === ativoBruto) ? ativoBruto : ''
  const [compacta, setCompacta] = useNavCompacta()
  useBrilho()
  useAncoras()
  const atualLabel = LINKS.find((l) => l.id === ativo)?.t ?? 'Início'
  useEffect(() => {
    document.title = 'Qubo · Segurança pós-quântica'
  }, [])

  return (
    <div className="lp">
      <div className="lp-progresso" aria-hidden="true" />
      <header className={`lp-nav ${compacta ? 'is-compacta' : ''}`}>
        <a href="#topo" className="lp-nav-logo" aria-label="Qubo, início">
          <DotMark forma="qubo" color="#FFFFFF" cell={6} />
        </a>
        <button
          type="button"
          className="lp-nav-atual"
          onClick={() => setCompacta(false)}
          aria-label="Abrir menu"
          tabIndex={compacta ? 0 : -1}
        >
          <span className="lp-nav-atual-in">
            <span className="lp-nav-dot" /> {atualLabel}
          </span>
        </button>
        <div className="lp-links-wrap">
          <nav aria-label="Seções" className="lp-links">
            {LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={ativo === l.id ? 'is-ativo' : ''}>
                {l.t}
              </a>
            ))}
          </nav>
        </div>
        <a href="#contato" className="lp-nav-cta" aria-label="Falar com a gente">
          <FontAwesomeIcon icon={faPaperPlane} className="lp-nav-cta-ico" />
          <span className="lp-nav-cta-txt">Falar com a gente</span>
        </a>
      </header>

      {/* HERO */}
      <section id="topo" className="lp-hero lp-stack">
        <div className="lp-hero-bg" aria-hidden="true">
          <div className="lp-hero-glow" />
          <div className="lp-hero-field">
            <DotField color="var(--azul)" pattern="interferencia" fade="topo" cell={22} />
          </div>
        </div>
        <div className="lp-hero-moldura" aria-hidden="true" />
        <div className="lp-wrap lp-hero-content lp-hero-centro">
          <div className="lp-hero-pills" data-reveal="zoom" style={d(0)}>
            <span className="lp-pill is-claro">Startup deep tech</span>
            <span className="lp-pill">Cibersegurança</span>
          </div>
          <h1 data-reveal="words">
            <Words>
              Protegendo os dados de hoje <span className="lp-grad">contra as ameaças quânticas de amanhã.</span>
            </Words>
          </h1>
          <p className="lp-lead" data-reveal style={d(0.25)}>
            A Qubo une inteligência artificial, defesa ativa e criptografia pós-quântica em uma única plataforma,
            começando pelo setor financeiro.
          </p>
          <div className="lp-ctas" data-reveal style={d(0.4)}>
            <a href="#solucao" className="lp-btn">
              <span>Conheça a plataforma</span>
              <span className="lp-btn-seta" aria-hidden="true">
                <FontAwesomeIcon icon={faChevronRight} />
              </span>
            </a>
            <a href="#ameaca" className="lp-btn lp-btn-ghost">
              Entender a ameaça
            </a>
          </div>
          <div className="lp-chips" data-reveal style={d(0.55)}>
            {chips.map((c) => (
              <span key={c} className="lp-chip">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEMA */}
      <section id="problema" className="lp-section lp-stack">
        <div className="lp-wrap">
          <p className="lp-eyebrow" data-reveal>O problema</p>
          <h2 data-reveal="words">
            <Words>
            Um banco guarda dados de <span className="lp-hl">milhões</span> de clientes.
            </Words>
          </h2>
          <div className="lp-grid-3">
            {dadosBanco.map((x, i) => (
              <article key={x.t} className="lp-card lp-card-item" data-reveal="flip" style={d(0.08 * i)}>
                <div className="lp-card-top">
                  <Ico icon={x.i} />
                  <span className="lp-lock" style={{ '--i': i }}>
                    <FontAwesomeIcon icon={faLock} /> RSA · ECC
                  </span>
                </div>
                <h3>{x.t}</h3>
              </article>
            ))}
          </div>
          <p className="lp-statement" data-reveal>
            Quase tudo isso é protegido por algoritmos tradicionais, como{' '}
            <strong className="lp-algo">
              <FontAwesomeIcon icon={faLock} /> RSA
            </strong>{' '}
            e{' '}
            <strong className="lp-algo">
              <FontAwesomeIcon icon={faLock} /> ECC
            </strong>
            . Matemática que um computador quântico poderá resolver.
          </p>
        </div>
      </section>

      {/* AMEAÇA */}
      <section id="ameaca" className="lp-section lp-stack lp-t-wipe">
        <div className="lp-wrap">
          <p className="lp-eyebrow" data-reveal>A ameaça quântica</p>
          <h2 data-reveal="words">
            <Words>
            Computadores quânticos avançados poderão quebrar a criptografia de <span className="lp-hl">hoje</span>.
            </Words>
          </h2>
          <div className="lp-grid-3">
            <article className="lp-card lp-card-risco" data-reveal="left" style={d(0.1)}>
              <div className="lp-card-top">
                <Ico icon={faLockOpen} risco />
                <span className="lp-tag lp-tag-risco">Vulnerável</span>
              </div>
              <p className="lp-big lp-big-risco">RSA · ECC</p>
              <p>
                Protegem comunicações, autenticam usuários e trocam chaves. O <b>algoritmo de Shor</b>, em um
                computador quântico poderoso, ameaça os problemas matemáticos em que se apoiam.
              </p>
            </article>
            <article className="lp-card" data-reveal style={d(0.22)}>
              <div className="lp-card-top">
                <Ico icon={faShieldHalved} />
                <span className="lp-tag">Mais resistente</span>
              </div>
              <p className="lp-big">AES-256</p>
              <p>
                A criptografia simétrica tem outro perfil de resistência: não é simplesmente eliminada pela computação
                quântica. Nem todo dado é quebrado automaticamente.
              </p>
            </article>
            <article className="lp-card lp-card-hot" data-reveal="right" style={d(0.34)}>
              <div className="lp-card-top">
                <Ico icon={faCertificate} />
                <span className="lp-tag">O mercado já se move</span>
              </div>
              <p className="lp-big lp-big-azul">NIST 2024</p>
              <p>
                Em agosto de 2024, o NIST publicou os padrões oficiais de criptografia pós-quântica:{' '}
                <b>FIPS 203, 204 e 205</b> (ML-KEM, ML-DSA e SLH-DSA).
              </p>
            </article>
          </div>

          <h3 className="lp-sub" data-reveal>Como funciona o quântico: bit clássico vs. qubit</h3>
          <div className="lp-quantico">
            <div className="lp-quantico-cards">
              {fundamentos.map((f, i) => (
                <article
                  key={f.t}
                  className={`lp-card lp-card-linha ${f.hot ? 'lp-card-hot' : ''}`}
                  data-reveal="left"
                  style={d(0.1 + i * 0.12)}
                >
                  <Ico icon={f.i} />
                  <div>
                    <span className="lp-tag">{f.t}</span>
                    <p>{f.d}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="lp-card lp-quantico-vis" data-reveal="zoom" style={d(0.2)}>
              <BitQubit />
            </div>
          </div>
        </div>
      </section>

      {/* HARVEST NOW, DECRYPT LATER */}
      <section id="risco" className="lp-section lp-stack lp-t-wipe">
        <div className="lp-wrap">
          <p className="lp-eyebrow" data-reveal>O risco que já existe</p>
          <h2 data-reveal="words">
            <Words>
            Harvest now, <span className="lp-hl">decrypt later.</span>
            </Words>
          </h2>
          <p className="lp-body" data-reveal style={d(0.2)}>
            Colete agora, descriptografe depois.
          </p>
          <Colheita etapas={colher} />
          <p className="lp-callout lp-callout-ico" data-reveal="zoom">
            <Ico icon={faClock} />
            <span>
              Dados que precisam ficar sigilosos por <strong>10 ou 20 anos</strong> já estão em risco hoje.
            </span>
          </p>
        </div>
      </section>

      {/* OPORTUNIDADE */}
      <section className="lp-section lp-banda lp-stack lp-t-circle">
        <div className="lp-wrap lp-banda-grid">
          <div>
          <p className="lp-eyebrow lp-eyebrow-claro" data-reveal>A oportunidade</p>
          <h2 data-reveal="words">
            <Words>
            Um dado roubado hoje pode virar um vazamento amanhã.
            </Words>
          </h2>
          <p className="lp-body" data-reveal style={d(0.2)}>
            As empresas precisam começar a migração agora, principalmente onde a informação deve continuar sigilosa por
            muitos anos.
          </p>
          </div>
          <div data-reveal="zoom" style={d(0.2)}>
            <Vazamento />
          </div>
        </div>
      </section>

      {/* SOLUÇÃO */}
      <section id="solucao" className="lp-section lp-stack lp-t-wipe">
        <div className="lp-wrap">
          <p className="lp-eyebrow" data-reveal>A solução</p>
          <h2 data-reveal="words">
            <Words>
            Qubo Shield: uma plataforma, <span className="lp-hl">quatro produtos.</span>
            </Words>
          </h2>
          <div className="lp-grid-4">
            {produtos.map((p, i) => (
              <article key={p.n} className={`lp-card ${p.hot ? 'lp-card-hot' : ''}`} data-reveal="flip" style={d(0.1 + i * 0.1)}>
                <Ico icon={p.i} />
                <span className="lp-num">{p.n}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
          <div className="lp-solucao-hub">
            <div data-reveal="zoom">
              <HubShield />
            </div>
            <p className="lp-statement" data-reveal="right">
              Descobrir riscos, corrigir vulnerabilidades, monitorar ameaças e acompanhar a evolução,{' '}
              <span className="lp-hl">em um só lugar</span>.
            </p>
          </div>
        </div>
      </section>

      {/* ARQUITETURA + ETAPAS */}
      <section id="como" className="lp-section lp-stack lp-t-wipe">
        <div className="lp-wrap">
          <p className="lp-eyebrow" data-reveal>Arquitetura</p>
          <h2 data-reveal="words">
            <Words>
            Da infraestrutura do cliente ao <span className="lp-hl">painel de risco.</span>
            </Words>
          </h2>
          {/* pipeline: cada camada numerada, de cima para baixo, com o dado descendo pelo trilho */}
          <ol className="lp-pipe" data-reveal-group>
            <li className="lp-pipe-trilho" aria-hidden="true">
              <span className="lp-pipe-carro">
                <span className="lp-pipe-pacote" />
              </span>
            </li>
            {[
              { n: '01', k: 'Origem', ...camadas[0], chips: camadas[0].d.split(' · ') },
              { n: '02', k: 'Coleta', ...camadas[1] },
              { n: '03', k: 'Preparo', ...camadas[2], chips: camadas[2].d.split(' · ') },
            ].map((c, i) => (
              <li key={c.t} className={`lp-pipe-item ${c.hot ? 'is-hot' : ''}`} style={{ '--i': i }}>
                <span className="lp-pipe-no">
                  <FontAwesomeIcon icon={c.i} />
                </span>
                <div className="lp-pipe-corpo">
                  <span className="lp-tag">
                    {c.n} · {c.k}
                  </span>
                  <h3>{c.t}</h3>
                  {c.chips ? (
                    <div className="lp-pipe-chips">
                      {c.chips.map((x) => (
                        <span key={x}>{x}</span>
                      ))}
                    </div>
                  ) : (
                    <p>{c.d}</p>
                  )}
                </div>
              </li>
            ))}
            <li className="lp-pipe-item" style={{ '--i': 3 }}>
              <span className="lp-pipe-no">
                <FontAwesomeIcon icon={faGears} />
              </span>
              <div className="lp-pipe-corpo">
                <span className="lp-tag">04 · Análise</span>
                <h3>Quatro motores trabalhando juntos</h3>
                <div className="lp-pipe-motores">
                  {motores.map((m) => (
                    <div key={m.t} className={`lp-pipe-motor ${m.hot ? 'is-hot' : ''}`}>
                      <FontAwesomeIcon icon={m.i} />
                      <div>
                        <b>{m.t}</b>
                        <small>{m.d}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </li>
            <li className="lp-pipe-item is-hot is-fim" style={{ '--i': 4 }}>
              <span className="lp-pipe-no">
                <FontAwesomeIcon icon={faGaugeHigh} />
              </span>
              <div className="lp-pipe-corpo">
                <span className="lp-tag">05 · Entrega</span>
                <h3>Qubo Dashboard</h3>
                <div className="lp-pipe-chips">
                  {['Alertas', 'Relatórios', 'Plano de migração'].map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            </li>
          </ol>
          <div className="lp-stack-tec" data-reveal>
            <span className="lp-tag">Stack</span>
            <span>
              <b>Java</b> backend corporativo
            </span>
            <span>
              <b>Python</b> análise e pesquisa
            </span>
            <span>
              <b>PostgreSQL</b> inventários
            </span>
          </div>

          <h3 className="lp-sub" data-reveal>Na prática: cinco etapas, do mapeamento à proteção</h3>
          <ol className="lp-flow lp-flow-5" data-reveal-group>
            {etapas.map((e, i) => (
              <li key={e.t} className="lp-flow-step" style={{ '--i': i }}>
                <div className="lp-card-top">
                  <Ico icon={e.i} />
                  <span className="lp-num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{e.t}</h3>
                <p>{e.d}</p>
              </li>
            ))}
          </ol>
          <Prioridade />
        </div>
      </section>

      {/* PAINEL */}
      <section className="lp-section lp-stack lp-t-wipe">
        <div className="lp-wrap">
          <p className="lp-eyebrow" data-reveal>O painel</p>
          <h2 data-reveal="words">
            <Words>
            Um diagnóstico em <span className="lp-hl">um único painel.</span>
            </Words>
          </h2>
          <div className="lp-grid-4" data-reveal-group>
            {painel.map((m, i) => (
              <article
                key={m.k}
                className={`lp-card lp-meter ${m.hot ? 'lp-card-hot' : ''} ${m.risco ? 'lp-card-risco' : ''}`}
                style={{ '--i': i, '--pct': `${m.pct}%` }}
              >
                <div className="lp-card-top">
                  <span className={`lp-tag ${m.risco ? 'lp-tag-risco' : ''}`}>{m.k}</span>
                  <Ico icon={m.i} risco={m.risco} />
                </div>
                <span className={`lp-big ${m.risco ? 'lp-big-risco' : m.hot ? 'lp-big-azul' : ''}`}>
                  <CountUp to={m.v} />
                </span>
                <span className="lp-meter-barra" />
                <p>{m.l}</p>
              </article>
            ))}
          </div>
          <p className="lp-nota" data-reveal>
            Números ilustrativos de uma empresa fictícia, para demonstrar o produto. Não são resultados reais.
          </p>
        </div>
      </section>

      {/* COMPUTAÇÃO QUÂNTICA */}
      <section className="lp-section lp-stack lp-t-wipe">
        <div className="lp-wrap">
          <p className="lp-eyebrow" data-reveal>Onde entra a computação quântica</p>
          <h2 data-reveal="words">
            <Words>
            Duas tecnologias, <span className="lp-hl">dois papéis.</span>
            </Words>
          </h2>
          <div className="lp-grid-2 lp-papeis">
            <article className="lp-card" data-reveal="left" style={d(0.1)}>
              <div className="lp-card-top">
                <span className="lp-tag">Protege os clientes</span>
                <Ico icon={faDesktop} />
              </div>
              <h3 className="lp-card-titulo">Criptografia pós-quântica</h3>
              <p>Roda em computadores convencionais. Não exige hardware quântico.</p>
              <ul className="lp-rows lp-rows-pilha">
                {algoritmos.map((a) => (
                  <li key={a.t}>
                    <span className="lp-rows-k">
                      <FontAwesomeIcon icon={a.i} />
                      <span className="lp-tag">{a.t}</span>
                    </span>
                    <span>{a.d}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="lp-card lp-card-hot" data-reveal="right" style={d(0.22)}>
              <div className="lp-card-top">
                <span className="lp-tag">Pesquisa e experimentação</span>
                <Ico icon={faAtom} />
              </div>
              <h3 className="lp-card-titulo">
                Computação quântica no <span className="lp-hl">Q-Lab</span>
              </h3>
              <p>Acesso por provedores de nuvem e simuladores, sem comprar um computador quântico.</p>
              <ul className="lp-rows lp-rows-pilha lp-rows-hot">
                {qlab.map((q) => (
                  <li key={q.n}>
                    <span className="lp-rows-k">
                      <FontAwesomeIcon icon={q.i} />
                      <span className="lp-tag">{q.n}</span>
                    </span>
                    <span>{q.d}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ACTIVE DEFENSE */}
      <section className="lp-section lp-caso lp-stack lp-t-circle lp-t-circle-l">
        <div className="lp-caso-field">
          <DotField color="var(--laranja)" pattern="onda" fade="direita" cell={22} />
        </div>
        <div className="lp-wrap">
          <p className="lp-eyebrow lp-eyebrow-laranja" data-reveal>Segurança de hoje</p>
          <h2 data-reveal="words">
            <Words>
            A IA percebe quando uma senha válida age como <span className="lp-hl-laranja">invasor</span>.
            </Words>
          </h2>
          <div className="lp-defesa">
            <div>
              <p className="lp-tag" data-reveal>Conta de um funcionário · sinais combinados</p>
              <ul className="lp-sinais" data-reveal-group>
                {sinais.map((s, i) => (
                  <li key={s.k} style={{ '--i': i }}>
                    <span className="lp-sinal-k">
                      <FontAwesomeIcon icon={s.i} />
                      <span className="lp-tag lp-tag-risco">{s.k}</span>
                    </span>
                    <span>{s.v}</span>
                  </li>
                ))}
                <li className="is-alerta" style={{ '--i': 4 }}>
                  <span>
                    <FontAwesomeIcon icon={faTriangleExclamation} /> <b>Alerta:</b> possível conta comprometida
                  </span>
                </li>
              </ul>
            </div>
            <article className="lp-card lp-card-vidro" data-reveal="right" style={d(0.2)}>
              <div className="lp-defesa-head">
                <div>
                  <span className="lp-tag">Qubo Active Defense</span>
                  <h3 className="lp-card-titulo">Não só avisa: impede.</h3>
                </div>
                <MedidorRisco valor={92} />
              </div>
              <ul className="lp-acoes" data-reveal-group>
                {defesa.map((x, i) => (
                  <li key={x.t} style={{ '--i': i }}>
                    <Ico icon={x.i} />
                    {x.t}
                  </li>
                ))}
              </ul>
              <p className="lp-nota-int">
                Integra com WAF, gateways de API e o monitoramento que a empresa já usa.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* MERCADO */}
      <section id="mercado" className="lp-section lp-stack lp-t-wipe">
        <div className="lp-wrap">
          <p className="lp-eyebrow" data-reveal>Clientes · B2B</p>
          <h2 data-reveal="words">
            <Words>
            Começamos pelo <span className="lp-hl">setor financeiro.</span>
            </Words>
          </h2>
          <div className="lp-mercado">
            {setores.map((s, i) => (
              <article
                key={s.t}
                className={`lp-card ${s.hot ? 'lp-card-hot lp-mercado-main' : ''}`}
                data-reveal={s.hot ? 'left' : 'flip'}
                style={d(0.08 * i)}
              >
                {s.hot ? (
                  <div className="lp-card-top">
                    <span className="lp-chip is-solid">Mercado prioritário</span>
                    <Ico icon={s.i} />
                  </div>
                ) : (
                  <Ico icon={s.i} />
                )}
                <h3 className={s.hot ? 'lp-card-titulo' : ''}>{s.t}</h3>
                <p>{s.d}</p>
                {s.f && <p className="lp-mercado-f">{s.f}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MODELO DE NEGÓCIO */}
      <section className="lp-section lp-stack lp-t-wipe">
        <div className="lp-wrap">
          <p className="lp-eyebrow" data-reveal>Modelo de negócio</p>
          <h2 data-reveal="words">
            <Words>
            Assinatura SaaS e <span className="lp-hl">receita recorrente.</span>
            </Words>
          </h2>
          <div className="lp-grid-3">
            {planos.map((p, i) => (
              <article key={p.n} className={`lp-card ${p.hot ? 'lp-card-hot' : ''}`} data-reveal="flip" style={d(0.1 + i * 0.12)}>
                <div className="lp-card-top">
                  <span className="lp-tag">{p.n}</span>
                  <Ico icon={p.ic} />
                </div>
                <p className="lp-big">{p.p}</p>
                <p>{p.u}</p>
                <ul className="lp-bullets">
                  {p.i.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="lp-receita" data-reveal>
            <div>
              <span className="lp-tag">Receita mensal simulada</span>
              <p className="lp-big lp-big-azul">R$ 250 mil</p>
            </div>
            <div>
              <MixReceita />
              <p className="lp-nota-int">
                <b>22 clientes:</b> 10 Starter, 8 Business e 4 Enterprise. Valores hipotéticos, só para ilustrar o
                modelo; não são previsão. Há também receita com consultoria e implantação.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GO-TO-MARKET + ROADMAP */}
      <section id="roadmap" className="lp-section lp-stack lp-t-wipe">
        <div className="lp-wrap">
          <p className="lp-eyebrow" data-reveal>Roadmap · 12 meses</p>
          <h2 data-reveal="words">
            <Words>
            Do piloto ao <span className="lp-hl">contrato recorrente.</span>
            </Words>
          </h2>

          {/* linha do tempo de 12 meses, com o MVP no meio */}
          <div className="lp-gantt" data-reveal-group>
            <div className="lp-gantt-barra">
              {roadmap.map((r, i) => (
                <span key={r.f} className={`lp-gantt-seg ${i === 3 ? 'is-fim' : ''}`} style={{ '--i': i }}>
                  <FontAwesomeIcon icon={r.i} />
                  {r.f}
                </span>
              ))}
              <span className="lp-gantt-mvp">
                <b>MVP</b> Qubo CryptoMap
              </span>
            </div>
            <ol className="lp-gantt-itens">
              {roadmap.map((r, i) => (
                <li key={r.f} style={{ '--i': i }}>
                  <h3>{r.t}</h3>
                  <p>{r.c}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* entrada no mercado: quatro passos curtos */}
          <div className="lp-passos-head" data-reveal>
            <span className="lp-tag">Entrada no mercado</span>
          </div>
          <ol className="lp-passos" data-reveal-group>
            {gtm.map((r, i) => (
              <li key={r.f} style={{ '--i': i }}>
                <Ico icon={r.i} />
                <div>
                  <h3>{r.t}</h3>
                  <p>{r.c}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="lp-fecho">
            <article className="lp-card lp-card-hot lp-capital" data-reveal="zoom">
              <span className="lp-tag">Capital inicial hipotético</span>
              <p className="lp-big lp-big-azul">R$ 1,5 mi</p>
              <p>12 meses de equipe, cloud, P&amp;D, segurança e vendas.</p>
            </article>
            <article className="lp-card" data-reveal style={d(0.12)}>
              <span className="lp-tag">Time</span>
              <div className="lp-time">
                {time.map((t, i) => (
                  <span key={t} className="lp-chip" style={{ '--i': i }}>
                    {t}
                  </span>
                ))}
              </div>
              <p className="lp-nota-int">
                Parcerias: universidades com pesquisa quântica, provedores de cloud, consultorias de segurança e
                auditoria.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* EQUIPE */}
      <section id="equipe" className="lp-section lp-stack lp-t-wipe">
        <div className="lp-wrap">
          <p className="lp-eyebrow lp-centro" data-reveal>
            Equipe
          </p>
          <h2 data-reveal="words" className="lp-centro">
            <Words>
            Quem está por trás da <span className="lp-hl">Qubo.</span>
            </Words>
          </h2>
          <div className="lp-equipe">
            {equipe.map((p, i) => (
              <article key={p.url} className="lp-pessoa" data-reveal="flip" style={d(0.1 + i * 0.12)}>
                <span className="lp-pessoa-foto">
                  <img
                    src={p.foto}
                    alt={`Foto de ${p.nome}`}
                    className={p.moldura ? 'is-moldura' : ''}
                    style={p.foco}
                    loading="lazy"
                  />
                </span>
                <h3 className="lp-pessoa-nome" title={p.nome}>
                  {p.curto ?? p.nome}
                </h3>
                <span className="lp-pessoa-sobre">{p.sobre}</span>
                <span className="lp-pessoa-curso">{p.curso}</span>
                <div className="lp-pessoa-links">
                  <a href={p.url} target="_blank" rel="noreferrer" className="lp-pessoa-link" aria-label={`${p.nome} no LinkedIn`}>
                    <span className="lp-pessoa-in" aria-hidden="true">
                      in
                    </span>
                    LinkedIn
                  </a>
                  <a href={p.github} target="_blank" rel="noreferrer" className="lp-pessoa-link is-gh" aria-label={`${p.nome} no GitHub`}>
                    <svg className="lp-pessoa-gh" viewBox="0 0 16 16" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
                      />
                    </svg>
                    GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="contato" className="lp-final lp-stack lp-t-circle">
        <div className="lp-final-field" aria-hidden="true">
          <DotField color="var(--azul)" pattern="nuvem" fade="direita" cell={22} />
        </div>
        <div className="lp-wrap lp-final-content">
          <p className="lp-eyebrow" data-reveal>Por que a Qubo</p>
          <h2 data-reveal="words">
            <Words>
            Enquanto outras soluções protegem sistemas isoladamente, a Qubo conecta{' '}
            <span className="lp-hl">inteligência</span>, <span className="lp-hl">proteção ativa</span> e{' '}
            <span className="lp-hl">segurança pós-quântica</span> em uma única estratégia.
            </Words>
          </h2>
          <div className="lp-final-marca" data-reveal="zoom" style={d(0.2)}>
            <span className="lp-final-logo">
              <DotMark forma="qubo" color="#FFFFFF" cell={18} />
            </span>
            <span>
              <b>QUBO</b>
              <small>Protegendo os dados de hoje contra as ameaças de amanhã.</small>
            </span>
          </div>
          <a href="mailto:[EMAIL DA EQUIPE]" className="lp-btn" data-reveal style={d(0.3)}>
            <span>Falar com a equipe</span>
            <span className="lp-btn-seta" aria-hidden="true">
              <FontAwesomeIcon icon={faChevronRight} />
            </span>
          </a>
        </div>
        {/* rodapé dentro da última seção: fora dela, ele passava por cima da seção grudada */}
        <footer className="lp-footer">
          <div className="lp-wrap lp-footer-row">
            <span>Qubo // Quantum Security Platform · Desafio IBM Quantum</span>
            <span>Ryan Jeimysson · Isabelly Bustamante · Lucas Scomparin</span>
          </div>
        </footer>
      </section>
    </div>
  )
}
