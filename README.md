# Qubo · Segurança pós-quântica

Projeto do **Desafio IBM Quantum** (FIAP). A Qubo é uma startup deep tech de cibersegurança que protege os dados de hoje contra as ameaças quânticas de amanhã, unindo inteligência artificial, defesa ativa e criptografia pós-quântica.

**🌐 Site no ar: [ryanjeimysson.github.io/qubo](https://ryanjeimysson.github.io/qubo/)**

## O que tem aqui

| Caminho | Conteúdo |
|---|---|
| `identidade-visual/` | Site da Qubo (landing page) e pranchas da identidade visual, em React + Vite |
| `teste_qiskit.py` | Primeiro teste com Qiskit |
| `simulacao_ruido.py` | Simulação de circuito com ruído |

## Rodar o site

```bash
cd identidade-visual
npm install
npm run dev
```

- Landing page: `http://localhost:5173/`
- Identidade visual: `http://localhost:5173/identidade`

## Rodar os testes do Qiskit

```bash
python -m venv .venv
source .venv/bin/activate
pip install qiskit qiskit-aer qiskit-ibm-runtime
python teste_qiskit.py
python simulacao_ruido.py
```

## Equipe

- **Ryan Jeimysson** · [LinkedIn](https://www.linkedin.com/in/ryanjeimysson/) · [GitHub](https://github.com/ryanjeimysson)
- **Isabelly Bustamante** · [LinkedIn](https://www.linkedin.com/in/isabellyvianachavierbustamantesa/) · [GitHub](https://github.com/isabellyvianachavier)
- **Lucas Scomparin** · [LinkedIn](https://www.linkedin.com/in/lucas-scomparin/) · [GitHub](https://github.com/LucScomparin)

> Os números de painel e receita no site são ilustrativos, para demonstrar o produto. Não são resultados reais.
