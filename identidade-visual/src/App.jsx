import { useEffect } from 'react'
import Board from './components/Board.jsx'
import Landing from './lp/Landing.jsx'
import { Conceito, Nomes, Sistema, Slide, Post } from './boards.jsx'

const pranchas = [
  { id: 'conceito', titulo: '01 · Conceito', w: 1200, h: 760, Comp: Conceito },
  { id: 'nomes', titulo: '02 · Nomes para votar', w: 1200, h: 760, Comp: Nomes },
  { id: 'sistema', titulo: '03 · Cores e tipografia', w: 1200, h: 760, Comp: Sistema },
  { id: 'slide', titulo: '04 · Slide de abertura', w: 1600, h: 900, Comp: Slide },
  { id: 'post', titulo: '05 · Post / card', w: 1080, h: 1350, Comp: Post, maxWidth: 720 },
]

function Identidade() {
  useEffect(() => {
    document.title = 'Qubo · Identidade visual'
  }, [])

  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">Qubo · Desafio IBM Quantum</p>
        <h1>Identidade visual</h1>
        <nav className="page-nav" aria-label="Pranchas">
          <a href={import.meta.env.BASE_URL}>← Landing page</a>
          {pranchas.map((p) => (
            <a key={p.id} href={`#${p.id}`}>
              {p.titulo}
            </a>
          ))}
        </nav>
      </header>

      {pranchas.map(({ id, titulo, w, h, Comp, maxWidth }) => (
        <section key={id} id={id} className="section">
          <p className="section-label">{titulo}</p>
          <Board w={w} h={h} maxWidth={maxWidth}>
            <Comp />
          </Board>
        </section>
      ))}
    </main>
  )
}

export default function App() {
  // tira o prefixo do GitHub Pages (/qubo/) antes de decidir a página
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '')
  const path = window.location.pathname.replace(base, '').replace(/\/+$/, '')
  return path === '/identidade' ? <Identidade /> : <Landing />
}
